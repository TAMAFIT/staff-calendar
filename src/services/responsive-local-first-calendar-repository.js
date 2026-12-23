import { LocalFirstCalendarRepository } from "./local-first-calendar-repository.js";
import { addMonths, parseISODate, toISODate } from "../utils/date.js";
import { historySemanticKey } from "../history-data.js";

const BROAD_PREFETCH_DAYS = 90;
const MONTH_GRID_SPAN_DAYS = 41;
const RECURRING_INSTANCE_PREFIX = "recurring:";
const MAX_HISTORY = 50;

function rangeLengthDays(startDate, endDate) {
  return Math.round((parseISODate(endDate).getTime() - parseISODate(startDate).getTime()) / 86_400_000);
}

function monthDataRange(anchorDate) {
  const first = new Date(anchorDate.getFullYear(), anchorDate.getMonth(), 1);
  const last = new Date(anchorDate.getFullYear(), anchorDate.getMonth() + 1, 0);
  return {
    startDate: toISODate(first),
    endDate: toISODate(last)
  };
}

export function normalizeCalendarReadRange(startDate, endDate) {
  const start = parseISODate(startDate);
  const end = parseISODate(endDate);
  const looksLikeMonthGrid = (
    rangeLengthDays(startDate, endDate) === MONTH_GRID_SPAN_DAYS
    && start.getDay() === 0
    && end.getDay() === 6
  );

  if (!looksLikeMonthGrid) return { startDate, endDate };

  const anchor = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 7);
  return monthDataRange(anchor);
}

function recurringInstanceId(event) {
  return `${RECURRING_INSTANCE_PREFIX}${encodeURIComponent(event.id)}:${event.startAt}`;
}

function readStoredSet(storage, key) {
  try {
    const value = JSON.parse(storage?.getItem(key) || "[]");
    return new Set(Array.isArray(value) ? value.map(String) : []);
  } catch {
    return new Set();
  }
}

function writeStoredSet(storage, key, set) {
  try {
    storage?.setItem(key, JSON.stringify([...set]));
  } catch {
    // The in-memory tombstones still keep this session consistent.
  }
}

function isLocalHistoryId(value) {
  return String(value || "").startsWith("local:") || String(value || "").startsWith("local-legacy:");
}

export function normalizeRecurringInstances(events, knownSeriesIds = new Set()) {
  const counts = new Map();
  events.forEach((event) => counts.set(event.id, (counts.get(event.id) || 0) + 1));
  counts.forEach((count, id) => {
    if (count > 1) knownSeriesIds.add(id);
  });

  return events.map((event) => {
    if (!knownSeriesIds.has(event.id)) return event;
    return {
      ...event,
      calendarEventId: event.id,
      id: recurringInstanceId(event),
      isRecurring: true,
      readOnly: true
    };
  });
}

function wrapRecurringAwareSource(source, knownSeriesIds) {
  return new Proxy(source, {
    get(target, property, receiver) {
      if (property === "listEvents") {
        return async (...args) => normalizeRecurringInstances(await target.listEvents(...args), knownSeriesIds);
      }
      const value = Reflect.get(target, property, receiver);
      return typeof value === "function" ? value.bind(target) : value;
    }
  });
}

export class ResponsiveLocalFirstCalendarRepository extends LocalFirstCalendarRepository {
  constructor(source, options = {}) {
    const knownRecurringSeriesIds = new Set();
    super(wrapRecurringAwareSource(source, knownRecurringSeriesIds), options);
    this.knownRecurringSeriesIds = knownRecurringSeriesIds;
    this.changeListeners = new Set();
    this.historyDeleteSyncing = false;
    this.historyHiddenIdsKey = `${this.storageKey}:history-hidden-ids`;
    this.historyHiddenMutationIdsKey = `${this.storageKey}:history-hidden-mutations`;
    this.historyHiddenSemanticKeysKey = `${this.storageKey}:history-hidden-semantic`;
    this.hiddenHistoryIds = readStoredSet(this.storage, this.historyHiddenIdsKey);
    this.hiddenHistoryMutationIds = readStoredSet(this.storage, this.historyHiddenMutationIdsKey);
    this.hiddenHistorySemanticKeys = readStoredSet(this.storage, this.historyHiddenSemanticKeysKey);
    this.readStatus = new Map();
    this.ensureHistoryIds();
    queueMicrotask(() => this.syncHistoryDeletes());
  }

  onChange(listener) {
    this.changeListeners.add(listener);
    return () => this.changeListeners.delete(listener);
  }

  emitChange() {
    this.changeListeners.forEach((listener) => {
      try { listener(); } catch { /* UI listeners must not affect synchronization */ }
    });
  }

  getCachedEvents(startDate, endDate) {
    const range = normalizeCalendarReadRange(startDate, endDate);
    return super.getCachedEvents(range.startDate, range.endDate);
  }

  ensureHistoryIds() {
    let changed = false;
    this.history = this.history.map((entry, index) => {
      if (entry?.historyId) return entry;
      changed = true;
      const key = encodeURIComponent(historySemanticKey(entry)).slice(0, 180);
      return { ...entry, historyId: `local-legacy:${key}:${index}` };
    });
    if (changed) this.persist();
  }

  persistHistoryDeletionState() {
    writeStoredSet(this.storage, this.historyHiddenIdsKey, this.hiddenHistoryIds);
    writeStoredSet(this.storage, this.historyHiddenMutationIdsKey, this.hiddenHistoryMutationIds);
    writeStoredSet(this.storage, this.historyHiddenSemanticKeysKey, this.hiddenHistorySemanticKeys);
  }

  markNewestLocalHistory(mutationId) {
    const latest = this.history[0];
    if (!latest?.localOnly) return;
    this.history[0] = {
      ...latest,
      historyId: `local:${mutationId}`,
      mutationId
    };
    this.persist();
  }

  saveBookingState({ records, history, outbox }) {
    // Commit the queue last. Restore previous values if local storage rejects a write.
    const writes = [[this.recordsKey, records], [this.historyKey, history], [this.outboxKey, outbox]];
    const undo = [];
    try {
      for (const [key, value] of writes) {
        const previous = this.storage.getItem(key);
        this.storage.setItem(key, JSON.stringify(value));
        undo.push([key, previous]);
      }
    } catch {
      this.storageError = true;
      for (const [key, previous] of undo.reverse()) {
        if (previous === null) this.storage.removeItem(key);
        else this.storage.setItem(key, previous);
      }
      throw new Error("端末に保存できません。操作を中止しました。空き容量を確認してください。");
    }
    this.queueSnapshot = JSON.stringify(outbox);
    this.storageError = false;
  }

  stageBooking(change) {
    const previous = { records:this.records, history:this.history, outbox:this.outbox };
    if (!this.queueUnchanged() || this.queueSnapshot !== JSON.stringify(this.outbox)) {
      throw new Error("別の画面で未同期操作が変わりました。画面を更新してください。");
    }
    this.outbox = [...this.outbox];
    this.staging = true;
    try {
      const result = change();
      this.markNewestLocalHistory(result.mutationId);
      this.saveBookingState(this);
      return result;
    } catch (error) {
      Object.assign(this, previous);
      throw error;
    } finally {
      this.staging = false;
    }
  }

  createEventOptimistic(input) {
    return this.stageBooking(() => super.createEventOptimistic(input));
  }

  updateEventOptimistic(id, input) {
    return this.stageBooking(() => super.updateEventOptimistic(id, input));
  }

  deleteEventOptimistic(id) {
    return this.stageBooking(() => super.deleteEventOptimistic(id));
  }

  async refreshOneRange(startDate, endDate) {
    const cached = this.getCachedEvents(startDate, endDate);
    if (cached.isFresh) return cached.events;
    const key = startDate + ":" + endDate;
    for (const [other, state] of this.readStatus) {
      if (this.readStatus.size < 32) break;
      if (other !== key && !state.reading) this.readStatus.delete(other);
    }
    const current = this.readStatus.get(key);
    if (current?.reading) return current.request;
    const started = this.now();
    const state = { reading: started, error: false };
    this.readStatus.set(key, state);
    state.request = super.refreshEvents(startDate, endDate).then(events => {
      this.emitChange();
      return events;
    }).catch(error => {
      state.error = true;
      throw error;
    }).finally(() => {
      state.duration = this.now() - started;
      state.reading = 0;
      delete state.request;
    });
    return state.request;
  }

  async prefetchCurrentAndNextMonth() {
    const now = new Date(this.now());
    const ranges = [
      monthDataRange(now),
      monthDataRange(addMonths(now, 1))
    ];

    for (const range of ranges) {
      try {
        await this.refreshOneRange(range.startDate, range.endDate);
      } catch {
        // Prefetch is best-effort. A failed month must not block the app or the next month.
      }
    }

    return this.getCachedEvents(ranges[0].startDate, ranges[1].endDate).events;
  }

  async refreshEvents(startDate, endDate) {
    // The app used to request roughly nine months at startup. That made the first
    // background read unnecessarily heavy and could leave future months looking empty.
    // Treat broad startup requests as a hint to warm only this month and next month,
    // one after the other. Any later month is fetched on demand when the user opens it.
    if (rangeLengthDays(startDate, endDate) > BROAD_PREFETCH_DAYS) {
      return this.prefetchCurrentAndNextMonth();
    }

    const range = normalizeCalendarReadRange(startDate, endDate);
    return this.refreshOneRange(range.startDate, range.endDate);
  }

  async refreshHistory() {
    const serverEntries = await this.source.listHistory(MAX_HISTORY);

    serverEntries.forEach((entry) => {
      const mutationMatch = entry.mutationId && this.hiddenHistoryMutationIds.has(String(entry.mutationId));
      const semantic = historySemanticKey(entry);
      const semanticMatch = this.hiddenHistorySemanticKeys.has(semantic);
      if (!mutationMatch && !semanticMatch) return;

      if (entry.historyId) this.hiddenHistoryIds.add(String(entry.historyId));
      if (mutationMatch) this.hiddenHistoryMutationIds.delete(String(entry.mutationId));
      if (semanticMatch) this.hiddenHistorySemanticKeys.delete(semantic);
    });

    const localPending = this.history.filter((entry) => {
      if (!entry.localOnly) return false;
      if (entry.historyId && this.hiddenHistoryIds.has(String(entry.historyId))) return false;
      if (entry.mutationId && this.hiddenHistoryMutationIds.has(String(entry.mutationId))) return false;
      if (this.hiddenHistorySemanticKeys.has(historySemanticKey(entry))) return false;
      return true;
    });

    const seen = new Set();
    this.history = [...serverEntries, ...localPending]
      .filter((entry) => {
        if (entry.historyId && this.hiddenHistoryIds.has(String(entry.historyId))) return false;
        if (entry.mutationId && this.hiddenHistoryMutationIds.has(String(entry.mutationId))) return false;
        if (this.hiddenHistorySemanticKeys.has(historySemanticKey(entry))) return false;

        const key = entry.mutationId
          ? `mutation:${entry.mutationId}`
          : `semantic:${historySemanticKey(entry)}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .slice(0, MAX_HISTORY);

    this.persist();
    this.persistHistoryDeletionState();
    this.emitChange();
    queueMicrotask(() => this.syncHistoryDeletes());
    return this.history;
  }

  deleteHistoryOptimistic(historyIds) {
    const ids = new Set((Array.isArray(historyIds) ? historyIds : [historyIds]).map(String).filter(Boolean));
    if (!ids.size) return [];

    const removed = this.history.filter((entry) => ids.has(String(entry.historyId || "")));
    removed.forEach((entry) => {
      const historyId = String(entry.historyId || "");
      if (!isLocalHistoryId(historyId)) {
        this.hiddenHistoryIds.add(historyId);
      } else if (entry.mutationId) {
        this.hiddenHistoryMutationIds.add(String(entry.mutationId));
      } else {
        this.hiddenHistorySemanticKeys.add(historySemanticKey(entry));
      }
    });

    this.history = this.history.filter((entry) => !ids.has(String(entry.historyId || "")));
    this.persist();
    this.persistHistoryDeletionState();
    this.emitChange();
    queueMicrotask(() => this.syncHistoryDeletes());
    return removed;
  }

  async syncHistoryDeletes() {
    if (this.historyDeleteSyncing || !this.hiddenHistoryIds.size) return;
    if (typeof navigator !== "undefined" && navigator.onLine === false) return;
    if (typeof this.source.deleteHistory !== "function") return;

    this.historyDeleteSyncing = true;
    const ids = [...this.hiddenHistoryIds];
    try {
      await this.source.deleteHistory(ids);
      ids.forEach((id) => this.hiddenHistoryIds.delete(id));
      this.persistHistoryDeletionState();
    } catch {
      // Keep tombstones and retry on the next refresh/online cycle.
    } finally {
      this.historyDeleteSyncing = false;
    }
  }

  rollback(op, error) {
    const laterForSameTarget = this.outbox.slice(1).filter((item) => item.targetId === op.targetId);

    // If a local create is rejected, every queued edit/delete that still points to
    // that temporary event is impossible too. Drop the dependency chain together.
    if (op.kind === "create" && laterForSameTarget.length) {
      const dependentIds = new Set(laterForSameTarget.map((item) => item.id));
      this.outbox = this.outbox.filter((item) => !dependentIds.has(item.id));
    }

    // A rejected update may already have been superseded by another complete update.
    // Keep the latest local state and let the later mutation become authoritative.
    if (op.kind === "update" && laterForSameTarget.length) {
      this.outbox = this.outbox.filter((item) => item.id !== op.id);
      this.persist();
      this.emitChange();
      return;
    }

    super.rollback(op, error);
    this.emitChange();
  }

  async retryPendingNow() {
    return this.syncNow({ manual: true });
  }

  checkedOperation(id, discard) {
    if (this.syncing) throw new Error("同期中です。完了後にもう一度確認してください。");
    const matches = this.outbox.filter(item => item.id === id);
    const op = matches[0];
    if (!id || matches.length !== 1 || !op.targetId || !["create", "update", "delete"].includes(op.kind)
        || this.storage.getItem(this.outboxKey) !== JSON.stringify(this.outbox)) {
      throw new Error("未同期操作が変わりました。画面を更新してください。");
    }
    const related = this.outbox.filter(item => item.targetId === op.targetId);
    if (discard && related.at(-1) !== op) throw new Error("同じ予約の新しい操作から破棄してください。");
    if (!discard && related[0] !== op) throw new Error("同じ予約の古い操作から送信してください。");
    return op;
  }

  discardPending(id) {
    const op = this.checkedOperation(id, true);
    if (op.kind === "create" ? !op.targetId.startsWith("local:") : op.before?.id !== op.targetId) {
      throw new Error("元の予約を確認できないため破棄できません。");
    }
    if (this.storage.getItem(this.recordsKey) !== JSON.stringify(this.records)
        || this.storage.getItem(this.historyKey) !== JSON.stringify(this.history)) {
      throw new Error("端末の予約または履歴が変わりました。画面を更新してください。");
    }
    const outbox = this.outbox.filter(item => item !== op);
    const records = this.records.filter(event => event.id !== op.targetId);
    if (op.kind !== "create") {
      const pending = outbox.some(item => item.targetId === op.targetId);
      records.push({ ...op.before, syncState: pending ? "pending" : undefined });
      records.sort((a, b) => a.startAt.localeCompare(b.startAt));
    }
    const history = this.history.filter(item => !(item.localOnly && item.mutationId === id));
    this.saveBookingState({ records, history, outbox });
    Object.assign(this, { records, history, outbox });
    this.emitChange();
  }

  retryPendingOne(id) {
    const selected = this.checkedOperation(id, false);
    return this.syncNow({ manual: true, selected });
  }

  async syncNow({ manual = false, selected = null } = {}) {
    if (this.syncing) return { status: "busy", remaining: this.outbox.length };
    if (this.storage && !this.queueUnchanged()) {
      this.storageError = true;
      return { status: "review", reason: "端末の保存内容が変わりました。別の画面を確認してください。", remaining:this.outbox.length };
    }
    if (!this.outbox.length) {
      this.syncHistoryDeletes();
      return { status: "empty", remaining: 0 };
    }
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      return { status: "offline", remaining: this.outbox.length };
    }

    this.syncing = true;
    if (!selected) clearTimeout(this.retryTimer);
    let succeeded = 0;
    let status = "done";
    let reason = "";
    try {
      while (this.outbox.length) {
        const op = selected || this.outbox[0];
        if (op.needsReview && !manual) {
          status = "review";
          reason = op.lastError || "Google側に重複の可能性があるため、自動再送を停止しています。";
          break;
        }
        if (!manual && op.nextAttemptAt && op.nextAttemptAt > this.now()) {
          const delay = Math.max(50, op.nextAttemptAt - this.now());
          clearTimeout(this.retryTimer);
          this.retryTimer = setTimeout(() => this.syncNow(), delay);
          status = "waiting";
          break;
        }

        try {
          let recovered = null;
          // For retrying an uncertain create, read the live calendar first.
          // Never infer two different event IDs are the same reservation.
          if (op.kind === "create" && (manual || Number(op.attempts || 0) > 0 || op.needsReview)) {
            const date = String(op.input?.startAt || "").slice(0, 10);
            if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error("未同期予約の日付を確認できません。");
            const remote = await this.source.listEvents(date, date, { fresh:true });
            const matches = remote.filter(event => op.id && event.creationId === op.id);
            if (matches.length === 1 && matches[0].id && !matches[0].isRecurring) {
              recovered = matches[0];
            }
            const collisions = remote.filter((event) => (
              (
                String(event.trainerId || "") === String(op.input?.trainerId || "")
                || (
                  !event.trainerId
                  && String(event.customerName || "").replace(/様+$/, "").trim() ===
                    String(op.input?.customerName || "").replace(/様+$/, "").trim()
                )
              )
              && String(event.startAt || "") < String(op.input?.endAt || "")
              && String(op.input?.startAt || "") < String(event.endAt || "")
            ));
            if (!recovered && (collisions.length || matches.length)) {
              op.needsReview = true;
              op.lastError = "Googleに同じ担当者・時間帯の別IDの予約があります。二重登録を避けるため送信を止めました。";
              op.lastAttemptAt = this.now();
              this.persist();
              this.emitChange();
              status = "review";
              reason = op.lastError;
              break;
            }
            op.needsReview = false;
          }
          if (manual) {
            // A deliberate retry can bypass only the timer, not duplicate checks.
            op.nextAttemptAt = 0;
            this.persist();
          }
          if (!this.queueUnchanged()) {
            this.storageError = true;
            status = "review";
            reason = "端末の保存内容が変わったため、送信を止めました。";
            break;
          }
          const confirmed = await this.syncOperation(op, recovered);
          this.outbox = this.outbox.filter(item => item !== op);
          this.writeRevision++;
          this.sentAt = this.now();
          this.verification?.track(op, confirmed);
          succeeded += 1;
          this.persist();
          this.emitChange();
          if (selected) break;
        } catch (error) {
          op.lastError = String(error?.message || "Googleへの同期に失敗しました。");
          op.lastAttemptAt = this.now();
          if (selected || error?.code === "VERSION_CONFLICT" || error?.code === "REVIEW_REQUIRED") {
            // Never roll back the selected booking or drain other cards on failure.
            op.needsReview = true;
            this.persist();
            reason = op.lastError;
            status = "review";
            break;
          }
          if (error?.retryable !== false) {
            this.scheduleRetry(op, error);
            this.emitChange();
            status = "retrying";
            reason = op.lastError;
            break;
          }
          this.rollback(op, error);
          status = "rejected";
          reason = String(error?.message || "Googleへの同期が拒否されました。");
        }
      }
    } finally {
      this.syncing = false;
      this.emitChange();
    }

    if (!selected) this.syncHistoryDeletes();
    if (!this.outbox.length && (this.hiddenHistoryMutationIds.size || this.hiddenHistorySemanticKeys.size)) {
      this.refreshHistory().catch(() => {});
    }
    return { status, succeeded, remaining: this.outbox.length, reason };
  }
}
