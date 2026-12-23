import { GOOGLE_APPS_SCRIPT_URL } from "../config.js";
import { loadOperatorId } from "../state.js";
import { CalendarRepository } from "./calendar-repository.js";
import { findBufferWarnings } from "./booking-proximity.js";

const RECURRING_INSTANCE_PREFIX = "recurring:";

function isConfigured(url) {
  return /^https:\/\/script\.google\.com\/macros\/s\//.test(String(url || ""));
}

function ensureConfigured(url) {
  if (isConfigured(url)) return;
  throw new Error("Googleカレンダー連携のURLが未設定です。Apps Scriptをデプロイしてから src/config.js に /exec URL を設定してください。");
}

// Apps Script may report an error after successfully creating the calendar
// event (e.g. during metadata/audit/property persistence). An unknown error
// is not evidence that removing a local pending reservation is safe.
function isDefinitiveRejection(message) {
  return /同じ担当トレーナーに重複する予約があります|予約が見つかりませんでした|未対応の操作です|確認してください|入力してください|一致しません|予約IDがありません/.test(String(message || ""));
}

function ensureSuccess(payload, { mutation = false } = {}) {
  if (payload?.status === "success") return payload;
  const error = new Error(payload?.message || "Googleカレンダーとの通信に失敗しました。");
  error.retryable = typeof payload?.retryable === "boolean"
    ? payload.retryable
    : mutation && !isDefinitiveRejection(error.message);
  if (typeof payload?.code === "string") error.code = payload.code;
  throw error;
}

function connectionError(message, cause, { retryable = true } = {}) {
  const error = new Error(message);
  error.retryable = retryable;
  error.cause = cause;
  return error;
}

function withMutationId(data, mutationId) {
  return mutationId ? { ...data, mutationId } : data;
}

export function normalizeExplicitRecurringEvent(event) {
  if (!event?.isRecurring) return event;
  const seriesId = String(event.calendarEventId || event.id || "");
  if (!seriesId || !event.startAt) return { ...event, isRecurring: true, readOnly: true };
  const currentId = String(event.id || "");
  const instanceId = currentId.startsWith(RECURRING_INSTANCE_PREFIX)
    ? currentId
    : `${RECURRING_INSTANCE_PREFIX}${encodeURIComponent(seriesId)}:${event.startAt}`;
  return {
    ...event,
    calendarEventId: seriesId,
    id: instanceId,
    isRecurring: true,
    readOnly: true
  };
}

export class GoogleCalendarRepository extends CalendarRepository {
  constructor({ endpoint = GOOGLE_APPS_SCRIPT_URL, fetchImpl = (...args) => globalThis.fetch(...args) } = {}) {
    super();
    this.endpoint = endpoint;
    this.metrics = [];
    this.fetchImpl = async (url, options) => {
      const controller = new AbortController();
      const started = Date.now();
      const timer = setTimeout(() => controller.abort(), 30000);
      const metric = { method: options.method, started, ok:false };
      try {
        const response = await fetchImpl(url, { ...options, signal: controller.signal });
        metric.status = response.status;
        if (!response.ok) return response;
        const payload = await response.json();
        metric.ok = payload?.status === "success";
        return { ok:true, json: async () => payload };
      } finally {
        clearTimeout(timer);
        metric.ms = Date.now() - started;
        this.metrics = [...this.metrics.slice(-49), metric];
      }
    };
  }

  async get(action, params = {}) {
    ensureConfigured(this.endpoint);
    const url = new URL(this.endpoint);
    url.searchParams.set("action", action);
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) url.searchParams.set(key, value);
    });

    let response;
    try {
      response = await this.fetchImpl(url, { method: "GET", redirect: "follow" });
    } catch (error) {
      throw connectionError("Googleカレンダーに接続できませんでした。", error);
    }
    if (!response.ok) throw connectionError("Googleカレンダーに接続できませんでした。");
    return ensureSuccess(await response.json());
  }

  async post(action, data = {}, { retryOnce = Boolean(data.mutationId) } = {}) {
    ensureConfigured(this.endpoint);
    const body = JSON.stringify({ action, operatorId: loadOperatorId(), ...data });
    const attempts = retryOnce ? 2 : 1;

    for (let attempt = 0; attempt < attempts; attempt += 1) {
      try {
        const response = await this.fetchImpl(this.endpoint, {
          method: "POST",
          redirect: "follow",
          // Do not add a Content-Type header. This keeps the Apps Script request CORS-simple.
          body
        });
        if (!response.ok) {
          // Even an HTTP 4xx from the GAS proxy does not prove the mutation
          // was never applied. Preserve the pending operation in the outbox.
          throw connectionError(`Googleカレンダーに接続できませんでした。（HTTP ${response.status}）`);
        }
        return ensureSuccess(await response.json(), { mutation: Boolean(data.mutationId) });
      } catch (error) {
        if (error?.name === "AbortError") throw connectionError("Googleの応答が30秒以内に届きませんでした。", error);
        if (error?.retryable === false || error?.code === "VERSION_CONFLICT" || error?.code === "REVIEW_REQUIRED") throw error;
        if (attempt + 1 < attempts) continue;
        if (error?.retryable) throw error;
        throw connectionError("Googleカレンダーに接続できませんでした。", error);
      }
    }

    throw connectionError("Googleカレンダーに接続できませんでした。");
  }

  async listEvents(startDate, endDate, { fresh = false } = {}) {
    const response = await this.get("staffCalendarList", { startDate, endDate, fresh: fresh ? 1 : undefined });
    if (!Array.isArray(response.events)) throw connectionError("予約一覧を確認できませんでした。");
    return response.events.map(normalizeExplicitRecurringEvent);
  }

  async getEvent(id) {
    const response = await this.get("staffCalendarGet", { id });
    return response.event ? normalizeExplicitRecurringEvent(response.event) : null;
  }

  async createEventWithHistory(input, { mutationId = "" } = {}) {
    const response = await this.post("staffCalendarCreate", withMutationId({ event: input }, mutationId));
    return { event: response.event, history: response.history || null };
  }

  async createEvent(input, options = {}) {
    return (await this.createEventWithHistory(input, options)).event;
  }

  async updateEventWithHistory(id, input, { mutationId = "", expectedUpdated } = {}) {
    const response = await this.post("staffCalendarUpdate", withMutationId({ id, event: input, expectedUpdated }, mutationId));
    return { event: response.event, history: response.history || null };
  }

  async updateEvent(id, input, options = {}) {
    return (await this.updateEventWithHistory(id, input, options)).event;
  }

  async deleteEventWithHistory(id, { mutationId = "", expectedUpdated } = {}) {
    const response = await this.post("staffCalendarDelete", withMutationId({ id, expectedUpdated }, mutationId));
    return { history: response.history || null };
  }

  async deleteEvent(id, options = {}) {
    await this.deleteEventWithHistory(id, options);
  }

  async findConflicts(candidate, excludeId = null) {
    if (!candidate.trainerId) return [];
    const date = candidate.startAt.slice(0, 10);
    const events = await this.listEvents(date, date);
    return events.filter((event) => {
      if (event.id === excludeId || event.trainerId !== candidate.trainerId) return false;
      return candidate.startAt < event.endAt && candidate.endAt > event.startAt;
    });
  }

  async findBufferWarnings(candidate, excludeId = null) {
    const date = candidate.startAt.slice(0, 10);
    return findBufferWarnings(await this.listEvents(date, date), candidate, excludeId);
  }

  async listHistory(limit = 50) {
    const response = await this.get("staffCalendarHistory", { limit });
    return response.entries || [];
  }

  async deleteHistoryResult(historyIds) {
    const response = await this.post("staffCalendarHistoryDelete", {
      historyIds: (Array.isArray(historyIds) ? historyIds : [historyIds]).map(String).filter(Boolean)
    }, { retryOnce: false });
    return {
      deleted: response.deleted || [],
      acknowledged: response.acknowledged || response.deleted || []
    };
  }

  async deleteHistory(historyIds) {
    return (await this.deleteHistoryResult(historyIds)).deleted;
  }
}
