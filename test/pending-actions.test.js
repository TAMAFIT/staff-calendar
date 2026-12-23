import test from "node:test";
import assert from "node:assert/strict";
import { HistoryV2CalendarRepository } from "../src/services/history-v2-calendar-repository.js";

const input = {
  startAt: "2026-12-30T10:00:00", endAt: "2026-12-30T11:00:00",
  customerName: "例", trainerId: "tamai", type: "member", duration: 60
};
const server = { ...input, id: "google" };
const changed = { ...input, customerName: "変更後" };

async function setup(source = {}) {
  const data = new Map();
  const storage = {
    getItem: key => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
    removeItem: key => data.delete(key)
  };
  const repo = new HistoryV2CalendarRepository(source, { storage, storageKey: "test" });
  await Promise.resolve();
  repo.upsertRecord(server);
  const first = repo.createEventOptimistic(input);
  repo.outbox[0].needsReview = true;
  repo.persist();
  await Promise.resolve();
  return { repo, first, storage };
}

test("send only the selected create and preserve the earlier review and later edit", async () => {
  const calls = [];
  const {repo, first} = await setup({
    listEvents: async () => [],
    createEvent: async (event, options) => { calls.push(options.mutationId); return {...event, id:"new"}; }
  });
  const create = repo.createEventOptimistic(input);
  const edit = repo.updateEventOptimistic(create.event.id, changed);
  assert.throws(() => repo.retryPendingOne(edit.mutationId), /古い/);
  assert.throws(() => repo.discardPending(create.mutationId), /新しい/);
  const request = repo.retryPendingOne(create.mutationId);
  assert.throws(() => repo.discardPending(first.mutationId), /同期中/);
  assert.equal((await request).succeeded, 1);
  assert.deepEqual(calls, [create.mutationId]);
  assert.deepEqual(repo.outbox.map(op => op.id), [first.mutationId, edit.mutationId]);
  assert.equal(repo.outbox[1].targetId, "new");
  assert.equal(repo.getEventCached("new").customerName, changed.customerName);
  repo.discardPending(edit.mutationId);
  assert.equal(repo.getEventCached("new").customerName, input.customerName);
  assert.equal(repo.getEventCached("new").syncState, undefined);
});

test("discard in reverse order restores deleted and edited data, never removes Google twin", async () => {
  const {repo, first, storage} = await setup();
  const edit = repo.updateEventOptimistic(server.id, changed);
  const del = repo.deleteEventOptimistic(server.id);
  repo.discardPending(del.mutationId);
  assert.equal(repo.getEventCached(server.id).syncState, "pending");
  assert.equal(repo.getEventCached(server.id).customerName, changed.customerName);
  repo.discardPending(edit.mutationId);
  repo.discardPending(first.mutationId);
  assert.deepEqual(JSON.parse(storage.getItem(repo.recordsKey)), [server]);
  assert.equal(storage.getItem(repo.outboxKey), "[]");
  assert.equal(repo.history.length, 0);
  assert.throws(() => repo.discardPending(first.mutationId), /変わり/);
});

test("send just one update or delete with its original mutation ID", async () => {
  const calls = [];
  const {repo, first} = await setup({
    updateEvent: async (id, data, options) => { calls.push([id, options.mutationId]); return {...data,id}; },
    deleteEvent: async (id, options) => { calls.push([id, options.mutationId]); }
  });
  const edit = repo.updateEventOptimistic(server.id, changed);
  const del = repo.deleteEventOptimistic(server.id);
  await repo.retryPendingOne(edit.mutationId);
  assert.equal(repo.getEventCached(server.id), null);
  assert.deepEqual(calls, [[server.id,edit.mutationId]]);
  await repo.retryPendingOne(del.mutationId);
  assert.deepEqual(calls[1], [server.id,del.mutationId]);
  assert.deepEqual(repo.outbox.map(op => op.id), [first.mutationId]);
});

test("collision and rejected request keep both cards for review", async () => {
  let count = 0;
  const {repo} = await setup({
    listEvents: async () => [server],
    createEvent: async () => { count++; },
    deleteEvent: async () => { throw Object.assign(new Error("rejected"), {retryable:false}); }
  });
  const del = repo.deleteEventOptimistic(server.id);
  assert.equal((await repo.retryPendingOne(repo.outbox[0].id)).status, "review");
  assert.equal(count, 0);
  assert.equal((await repo.retryPendingOne(del.mutationId)).status, "review");
  assert.equal(repo.outbox.length, 2);
  assert.ok(repo.outbox.every(op => op.needsReview));
});

test("discard refuses stale queues and rolls back failed storage writes", async () => {
  const {repo, first, storage} = await setup();
  const original = storage.getItem(repo.outboxKey);
  storage.setItem(repo.outboxKey, "[]");
  assert.throws(() => repo.discardPending(first.mutationId), /変わり/);
  storage.setItem(repo.outboxKey, original);
  const set = storage.setItem;
  storage.setItem = (key, value) => { if (key === repo.outboxKey) throw new Error(); set(key,value); };
  assert.throws(() => repo.discardPending(first.mutationId), /中止/);
  assert.equal(repo.outbox.length, 1);
  assert.equal(JSON.parse(storage.getItem(repo.recordsKey)).length, 2);
  assert.equal(JSON.parse(storage.getItem(repo.historyKey)).length, 1);
});
