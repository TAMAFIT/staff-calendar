import { escapeHtml } from "./utils/html.js";
import { GoogleCalendarRepository } from "./services/google-calendar-repository.js";

const STORAGE_KEY = "tamafit_staff_calendar_local_first_v1";
const MONTH_LIMIT = 36;
const TRAINERS = { tamai: "玉井", obayashi: "大林" };
let state = { phase: "idle", checkedAt: 0, fingerprint: "", results: [], checkedCount: 0, error: "" };
let pendingAudit = null;

function validDate(event) {
  const date = String(event?.startAt || "").slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : "";
}

export function readLocalAuditSnapshot(storage) {
  if (!storage) throw new Error("この端末の保存領域を読み取れません。");
  const parse = (key) => {
    const raw = storage.getItem(key);
    if (raw === null) return [];
    const value = JSON.parse(raw);
    if (!Array.isArray(value)) throw new Error("端末の予約データ形式を確認できません。");
    return value;
  };
  return {
    records: parse(STORAGE_KEY + ":records"),
    outbox: parse(STORAGE_KEY + ":outbox")
  };
}

function fingerprintOf(snapshot) {
  return JSON.stringify([snapshot.records, snapshot.outbox]);
}

export function getAuditRanges(records) {
  const months = [...new Set(records.map(validDate).filter(Boolean).map((day) => day.slice(0, 7)))].sort();
  if (months.length > MONTH_LIMIT) throw new Error("端末の予約期間が広すぎます。照合範囲の分割が必要です。");
  const groups = [];
  for (const month of months) {
    const current = groups.at(-1);
    const expectedNext = current ? new Date(Date.UTC(+current.last.slice(0,4), +current.last.slice(5,7), 1)).toISOString().slice(0,7) : "";
    if (current && month === expectedNext && current.count < 3) {
      current.last = month;
      current.count += 1;
    } else {
      groups.push({ first: month, last: month, count: 1 });
    }
  }
  return groups.map(({ first, last }) => ({
    startDate: first + "-01",
    endDate: new Date(Date.UTC(+last.slice(0, 4), +last.slice(5, 7), 0)).toISOString().slice(0, 10)
  }));
}

function normalizedCustomerName(value) {
  return String(value || "")
    .normalize("NFKC")
    .replace(/[\s\u3000]/g, "")
    .replace(/様+$/u, "");
}

function slotKey(event) {
  return [
    String(event.startAt || ""),
    String(event.endAt || ""),
    String(event.trainerId || "")
  ].join("|");
}

function compareKey(event) {
  return [
    slotKey(event),
    normalizedCustomerName(event.customerName),
    String(event.type || "")
  ].join("|");
}

export function compareBookings(snapshot, remoteEvents) {
  // IDs are authoritative. Never merge records because names or times happen to match.
  const byId = new Map(remoteEvents.map((event) => [String(event.id), event]));
  const queued = new Set(snapshot.outbox.map((operation) => String(operation?.targetId || "")));
  const results = [];
  for (const local of snapshot.records) {
    if (!validDate(local) || !local?.id) continue;
    const remote = byId.get(String(local.id));
    const pending = queued.has(String(local.id)) || local.syncState === "pending" || String(local.id).startsWith("local:");
    if (remote) {
      if (compareKey(local) !== compareKey(remote)) {
        results.push({ kind: "different", local, remote, pending });
      }
    } else {
      // Same time with a different ID is still a separate event; show it only as
      // a duplication warning, never as evidence that the IDs match.
      const overlaps = remoteEvents.filter((event) => (
        String(event.id) !== String(local.id)
        && String(event.trainerId || "") === String(local.trainerId || "")
        && String(event.startAt || "") < String(local.endAt || "")
        && String(local.startAt || "") < String(event.endAt || "")
      ));
      results.push({ kind: "missing", local, remote: null, pending, overlaps });
    }
  }
  return results.sort((a, b) => String(a.local.startAt).localeCompare(String(b.local.startAt)));
}
function currentSnapshot() {
  return readLocalAuditSnapshot(globalThis.localStorage);
}

function panelResults(results) {
  return results.map(({ kind, local, remote, pending, overlaps }) => {
    const dt = String(local.startAt || "");
    const end = String(local.endAt || "");
    const trainer = TRAINERS[local.trainerId] || "担当未指定";
    const subtitle = kind === "missing" ? "Googleに同じIDの予約なし" : "Googleと内容が不一致";
    const googleText = remote
      ? `<p class="booking-audit__remote">Google側：${escapeHtml(remote.customerName || "名前なし")} / ${escapeHtml(String(remote.startAt || "").slice(11,16))}〜${escapeHtml(String(remote.endAt || "").slice(11,16))}</p>`
      : "";
    const overlapText = kind === "missing" && overlaps?.length
      ? `<p class="booking-audit__warning">Google側の同時間帯に別IDの予約あり：${overlaps.slice(0, 3).map((event) => `${escapeHtml(event.customerName || "名前なし")}（${escapeHtml(String(event.startAt || "").slice(11, 16))}〜${escapeHtml(String(event.endAt || "").slice(11, 16))}）`).join("、")}。二重登録に注意してください。</p>`
      : "";
    return `<li class="booking-audit__item">
      <div><strong>${escapeHtml(dt.slice(0, 10).replaceAll("-", "/"))} ${escapeHtml(dt.slice(11,16))}〜${escapeHtml(end.slice(11,16))}</strong>
      <span class="booking-audit__label">${subtitle}</span></div>
      <div>${escapeHtml(local.customerName || "名前なし")} / ${escapeHtml(trainer)}${pending ? ' <strong class="booking-audit__pending">［端末内の未同期処理あり］</strong>' : ""}</div>
      ${googleText}
      ${overlapText}
    </li>`;
  }).join("");
}

const attemptTime = new Intl.DateTimeFormat("ja-JP", {
  timeZone: "Asia/Tokyo", dateStyle: "short", timeStyle: "short"
});

function bookingSummary(event) {
  if (!event) return "予約情報なし";
  const start = String(event.startAt || "");
  const end = String(event.endAt || "");
  const date = validDate(event).replaceAll("-", "/");
  const time = date ? `${date} ${start.slice(11, 16)}` : "日時不明";
  const until = end.slice(11, 16) ? `〜${end.slice(11, 16)}` : "";
  const trainer = TRAINERS[event.trainerId] || "担当未指定";
  return `<strong>${escapeHtml(time + until)}</strong><br>${escapeHtml(event.customerName || "名前なし")} / ${escapeHtml(trainer)}`;
}

const SEND_LABELS = { create: "Googleに登録", update: "Googleの予約を変更", delete: "Googleの予約を削除" };

export function operationPrompt(op, discard) {
  const event = op.kind === "delete" ? op.before : { ...op.before, ...op.input };
  const title = [event?.customerName || "名前なし", TRAINERS[event?.trainerId],
    String(event?.startAt || "").slice(0, 16).replace("T", " "), String(event?.endAt || "").slice(11, 16)].join(" ");
  const effect = {
    create: "この端末の仮予約を取り除きます。",
    update: "端末の表示を変更前に戻します。",
    delete: "端末の表示を削除前に戻します。"
  };
  return discard
    ? title + "\n\n" + effect[op.kind] + "Google側の予約は変更しません。すでにGoogleに反映された内容はそのままです。\nこの未同期操作だけを破棄しますか？"
    : title + "\n\nこの1件だけを送信します。\n" + SEND_LABELS[op.kind] + "しますか？";
}

function pendingOperations(outbox, busy) {
  return outbox.map((entry, index) => {
    const op = entry || {};
    const kind = { create: "新規予約", update: "予約変更", delete: "予約削除" }[op.kind];
    const booking = op.kind === "update" && op.input ? { ...op.before, ...op.input } : op.input;
    const status = op.needsReview ? "要確認（自動再送停止）"
      : op.attempts > 0 ? "再送待ち" : "Google反映未確認";
    const last = op.lastAttemptAt ? new Date(op.lastAttemptAt) : null;
    const earlier = outbox.slice(0, index).some(item => item?.targetId === op.targetId);
    const later = outbox.slice(index + 1).some(item => item?.targetId === op.targetId);
    const blocked = busy || !op.id || !op.targetId || !kind;
    return `<li class="booking-audit__item">
      <strong>${index + 1}. ${escapeHtml(kind || "操作不明")}</strong>　${status}
      ${op.kind === "update" && op.before ? `<p>変更前　${bookingSummary(op.before)}</p>` : ""}
      <p>${op.kind === "update" ? "変更後　" : ""}${bookingSummary(op.kind === "delete" ? op.before : booking)}</p>
      ${last && Number.isFinite(last.getTime()) ? `<p class="booking-audit__muted">最終試行：${attemptTime.format(last)}</p>` : ""}
      ${op.lastError ? `<p class="booking-audit__pending">エラー：${escapeHtml(op.lastError)}</p>` : ""}
      <div class="booking-audit__actions">
        <button type="button" class="booking-audit__button" data-action="send-pending" data-op="${escapeHtml(op.id)}" ${blocked || earlier ? "disabled" : ""}>${escapeHtml(SEND_LABELS[op.kind] || "送信")}</button>
        <button type="button" class="booking-audit__button" data-action="discard-pending" data-op="${escapeHtml(op.id)}" ${blocked || later ? "disabled" : ""}>未同期操作を破棄</button>
      </div>
      ${earlier || later ? '<p class="booking-audit__muted">同じ予約は古い操作から送信、新しい操作から破棄できます。</p>' : ""}
    </li>`;
  }).join("");
}

const STYLES = `<style>
.booking-audit{margin:24px 0 16px;padding:16px;border:1px solid #d2ded6;border-radius:14px;background:#f7faf8;color:#22352a;font-size:13px;line-height:1.65}
.booking-audit h2{font-size:16px;margin:0 0 5px}
.booking-audit p{margin:5px 0}
.booking-audit__muted{color:#5e6f65}
.booking-audit__button{margin:11px 0 4px;padding:9px 16px;min-height:42px;border:1px solid #17814a;border-radius:8px;background:#fff;color:#086039;font-size:14px;font-weight:750}
.booking-audit__actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.booking-audit__actions button{flex:1 1 145px;min-height:44px;margin:0}
.booking-audit__actions [data-action="discard-pending"]{background:white;border:1px solid #a04032;color:#923124}
.booking-audit__button:disabled{opacity:.6}
.booking-audit__operations summary{cursor:pointer;padding:12px 0;min-height:44px;box-sizing:border-box}
.booking-audit__operations summary span{font-size:13px;text-decoration:underline}
.booking-audit__operations[open] .show-details,.booking-audit__operations:not([open]) .hide-details{display:none}
.booking-audit__list{list-style:none;margin:10px 0;padding:0;display:grid;gap:8px}
.booking-audit__item{padding:10px;background:white;border:1px solid #e3d4ad;border-left:4px solid #ca8d2c;border-radius:8px;overflow-wrap:anywhere}
.booking-audit__item strong{font-weight:750}
.booking-audit__label{margin-left:8px;color:#926315;font-weight:800}
.booking-audit__pending{color:#9c3c2f;font-size:12px}
.booking-audit__remote{color:#7e4b13}
.booking-audit__warning{padding:9px 11px;border-radius:8px;background:#fff1df;color:#7b391c}
.booking-audit__error{padding:9px 11px;border-radius:8px;background:#fff0f0;color:#8b2525}
.booking-audit__success{font-weight:750;color:#0e6e41}
</style>`;

export function renderBookingAuditPanel({ syncState = {}, expanded = false, checks = [] } = {}) {
  let snapshot;
  try { snapshot = currentSnapshot(); } catch (error) {
    return `<section class="booking-audit" data-booking-audit>${STYLES}<h2>端末とGoogleの予約照合（試験機能）</h2><p class="booking-audit__error">${escapeHtml(error.message || "端末の保存データを読み取れません。")}</p></section>`;
  }
  const changed = state.checkedAt && state.fingerprint !== fingerprintOf(snapshot);
  const status = state.phase === "checking"
    ? '<p role="status">Googleカレンダーと照合しています…</p>'
    : state.phase === "error"
      ? `<p class="booking-audit__error" role="alert">照合できませんでした：${escapeHtml(state.error)}。予約がないという意味ではありません。</p>`
      : state.checkedAt && changed
        ? '<p class="booking-audit__warning">照合後に端末の予約データが変わりました。再照合してください。</p>'
        : state.checkedAt && state.results.length
          ? `<p class="booking-audit__warning" role="status">要確認：アプリ側とGoogle側で ${state.results.length} 件の差があります。</p><ul class="booking-audit__list">${panelResults(state.results)}</ul>`
          : state.checkedAt
            ? `<p class="booking-audit__success" role="status">照合した端末保存の予約 ${state.checkedCount} 件に差分は見つかりませんでした。</p>`
            : "<p>まだ照合していません。</p>";
  const stamp = state.checkedAt ? new Date(state.checkedAt).toLocaleString("ja-JP", {timeZone:"Asia/Tokyo"}) : "";
  return `<section class="booking-audit" data-booking-audit aria-label="Googleとの予約照合">
    ${STYLES}
    <h2>端末とGoogleの予約照合（試験機能）</h2>
    ${checks.some(item => item.issue) ? `<div class="booking-audit__error" data-readback-issue>
      <strong>送信後の確認が必要です。再入力の前にGoogle側を確認してください。</strong>
      ${checks.filter(item => item.issue).map(item => `<div class="booking-audit__item">
        ${bookingSummary(item)}<p>${escapeHtml(item.issue)}</p>
        <button type="button" class="booking-audit__button" data-action="acknowledge-write" data-id="${escapeHtml(item.id)}">確認済みにする</button>
      </div>`).join("")}
      <button type="button" class="booking-audit__button" data-action="recheck-write">反映を再確認</button>
    </div>` : ""}
    <p class="booking-audit__muted">このスマホに保存されている予約 ${snapshot.records.length} 件をGoogleカレンダーの実データと比較します。他のスタッフのスマホも、それぞれ照合してください。</p>
    <button class="booking-audit__button" type="button" data-action="run-booking-audit" ${state.phase === "checking" ? "disabled" : ""}>Googleと照合する</button>
    ${snapshot.outbox.length ? `<div class="booking-audit__warning" role="status">
      <details class="booking-audit__operations" ${expanded ? "open" : ""}>
        <summary><strong>この端末の未同期操作：${snapshot.outbox.length}件</strong> <span class="show-details">詳細を見る</span><span class="hide-details">閉じる</span></summary>
        <ol class="booking-audit__list">${pendingOperations(snapshot.outbox, syncState.busy)}</ol>
        <button type="button" class="booking-audit__button" data-action="export-pending">未同期操作の控えを保存</button>
      </details>
      <p>${escapeHtml(snapshot.outbox[0]?.lastError || "Googleへの反映を確認できていない操作があります。")}</p>
      <button class="booking-audit__button" type="button" data-action="retry-booking-sync" ${syncState.busy ? "disabled" : ""}>${syncState.busy ? "送信を確認中…" : "未同期操作をまとめて送信"}</button>
      <p class="booking-audit__muted">先頭から順番に再送します。Googleに同じ担当者・時間帯の予約がある場合は安全のため停止します。</p>
    </div>` : `<p class="booking-audit__success">この端末の未同期操作：0件</p>`}
    ${syncState.message ? `<p class="${syncState.warning ? "booking-audit__warning" : "booking-audit__success"}" role="status">${escapeHtml(syncState.message)}</p>` : ""}
    ${stamp ? `<p class="booking-audit__muted">前回照合：${escapeHtml(stamp)}（Google側は最大約20秒のキャッシュがあり得ます）</p>` : ""}
    ${status}
    <p class="booking-audit__muted">「Googleと照合する」は読み取り専用です。各カードから1件ずつ送信・破棄できます。破棄してもGoogle側の予約は変わりません。</p>
    ${state.results.some((item) => item.pending) && !changed && state.phase !== "error"
      ? '<p class="booking-audit__warning">未同期予約を入れ直すと、後の自動再送で二重予約になる可能性があります。再登録する前に同期状態を確認してください。</p>' : ""}
  </section>`;
}

export async function runBookingAudit(refreshPanel) {
  if (pendingAudit) return pendingAudit;
  let snapshot;
  try { snapshot = currentSnapshot(); } catch (error) {
    state = { ...state, phase: "error", error: error.message || "端末の保存データを読み取れません。" };
    refreshPanel();
    return;
  }
  state = { ...state, phase: "checking", error: "", results: [] };
  refreshPanel();
  pendingAudit = (async () => {
    try {
      const ranges = getAuditRanges(snapshot.records);
      const source = new GoogleCalendarRepository();
      const serverLists = await Promise.all(ranges.map(({ startDate, endDate }) => source.listEvents(startDate, endDate)));
      const latest = currentSnapshot();
      if (fingerprintOf(snapshot) !== fingerprintOf(latest)) {
        throw new Error("照合中に端末の予約内容が変わりました。もう一度照合してください。");
      }
      const remote = serverLists.flat();
      state = {
        phase: "done",
        results: compareBookings(snapshot, remote),
        checkedCount: snapshot.records.length,
        checkedAt: Date.now(),
        fingerprint: fingerprintOf(snapshot),
        error: ""
      };
    } catch (error) {
      state = { ...state, phase: "error", error: error.message || "通信に失敗しました。" };
    } finally {
      pendingAudit = null;
      refreshPanel();
    }
  })();
  return pendingAudit;
}
