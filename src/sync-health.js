import { escapeHtml } from "./utils/html.js";

export function syncHealth({ queue = [], checks = [], online, storageError, fetchedAt, error, reading, sending, sentAt, now = Date.now() }) {
  const review = queue.filter(op => op.needsReview).length;
  const elapsed = queue.length ? now - (queue[0]?.createdAt || now) : 0;
  const delayed = queue.some(op => op.attempts || op.lastError) || elapsed >= 15000;
  const age = fetchedAt ? Math.max(0, now - fetchedAt) : Infinity;
  const slow = reading && now - reading >= 5000;
  const issues = [];
  const mismatches = checks.filter(item => item.issue).length;
  let level = "normal";
  if (storageError) issues.push("端末保存に失敗・画面を閉じないでください");
  if (!online) issues.push("オフライン");

  if (queue.length) {
    const label = sending && !delayed && !review ? "送信中" : "未同期";
    issues.push(`${label} ${queue.length}件${review ? "（うち要確認 " + review + "件）" : ""}`);
  }
  if (mismatches) issues.push(`反映要確認 ${mismatches}件`);
  if (storageError || !online || mismatches || review || elapsed >= 30000) level = "danger";
  else if (delayed || elapsed >= 5000 || slow || error || (fetchedAt && age >= 300000)) level = "warn";
  else if (checks.length || reading || queue.length || !fetchedAt) level = "info";

  if (online && error && !reading) issues.push("予約の取得に失敗");
  else if (online && slow) issues.push("Googleの応答待ち");
  else if (online && fetchedAt && age >= 300000) issues.push("最新情報を確認できていません");

  const last = fetchedAt ? new Date(fetchedAt).toLocaleTimeString("ja-JP", {
    timeZone:"Asia/Tokyo", hour:"2-digit", minute:"2-digit"
  }) : "";
  const when = age >= 86400000 ? "1日以上前" : age >= 300000 ? `${Math.floor(age / 60000)}分前` : last;
  const received = fetchedAt ? `予約取得 ${when}` : "予約取得未確認";
  const message = issues.join(" ・ ") || (checks.length ? "送信済み・Google反映を確認中" : reading || !fetchedAt ? "予約を取得中" :
    sentAt && now - sentAt < 8000 ? "Googleに反映しました" : "未同期なし");
  const hint = storageError ? "保存容量を確認してください" :
    queue.length && (delayed || !online) ? "再入力せず詳細を確認してください" :
    error || !online || (age >= 300000 && fetchedAt) ? "他の端末の変更が未取得の可能性があります" : "";
  return { level, message, received, hint };
}

export function healthMarkup(state) {
  const { level, message, received, hint } = syncHealth(state);
  return `<div class="sync-strip" data-level="${level}">
    <div role="status"><strong>${escapeHtml(message)}</strong>
      <small>${escapeHtml(received)}${hint ? "　" + escapeHtml(hint) : ""}</small>
    </div>
    ${state.queue.length || state.checks?.some(item => item.issue) ? '<button data-action="sync-details">詳細を見る</button>' : ""}
    ${state.online && !state.reading && (state.error || !state.fetchedAt || Date.now()-state.fetchedAt >= 300000) ? '<button data-action="refresh-visible">再取得</button>' : ""}
  </div>`;
}

export function flagEvents(events, outbox, checks = new Map()) {
  const flags = new Map();
  for (const op of outbox) {
    if (!flags.has(op.targetId) || op.needsReview) flags.set(op.targetId,
      op.needsReview ? (/二重|重複/.test(op.lastError || "") ? "重複の可能性" : "要確認") : "未同期");
  }
  return events.map(event => {
    const label = flags.get(event.id) || (checks.get(event.id)?.issue ? "反映要確認" : "") || (event.syncState === "pending" ? "要確認" : "");
    return label ? { ...event, syncLabel:label } : event;
  });
}

export function syncAttribute(event) {
  return event.syncLabel ? `data-sync-flag="${escapeHtml(event.syncLabel)}"` : "";
}

export function syncLabel(event) {
  return event.syncLabel ? `<em class="sync-label">! ${escapeHtml(event.syncLabel)}</em>` : "";
}
