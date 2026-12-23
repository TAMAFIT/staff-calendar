import test from "node:test";
import assert from "node:assert/strict";
import { readLocalAuditSnapshot, getAuditRanges, compareBookings, renderBookingAuditPanel } from "../src/local-booking-audit.js";

const local = (id, name = "森", date = "2026-11-01") => ({
  id, customerName: name, trainerId: "obayashi",
  startAt: date + "T16:00:00", endAt: date + "T17:00:00",
  type: "member", duration: 60
});
const storage = (data) => ({
  getItem(key) { return Object.prototype.hasOwnProperty.call(data, key) ? data[key] : null; }
});

test("the user's local booking absent from Google is listed", () => {
  const snapshot = {records:[local("local:create-1")], outbox:[{targetId:"local:create-1",kind:"create"}]};
  const [item] = compareBookings(snapshot, []);
  assert.equal(item.kind, "missing");
  assert.equal(item.pending, true);
  assert.equal(item.local.customerName, "森");
});

test("same event ID but different name is reported as a mismatch", () => {
  const res = compareBookings({records:[local("google-1","森さん")],outbox:[]}, [local("google-1","森")]);
  assert.equal(res.length, 1);
  assert.equal(res[0].kind, "different");
});

test("same booking found by ID is not reported", () => {
  assert.deepEqual(compareBookings({records:[local("google-1")],outbox:[]},[local("google-1")]),[]);
});

test("matching details with a different ID are reported as a separate booking", () => {
  const result = compareBookings({records:[local("local:create-1")],outbox:[]},[local("google-1")]);
  assert.equal(result.length,1);
  assert.equal(result[0].kind,"missing");
  assert.equal(result[0].overlaps[0].id,"google-1");
});

test("server-side deletion of a locally cached booking is listed", () => {
  assert.equal(compareBookings({records:[local("google-1")],outbox:[]},[])[0].kind,"missing");
});

test("audit examines all local months in groups of up to three consecutive months", () => {
  assert.deepEqual(getAuditRanges([local("a","A","2026-10-01"),local("b","B","2026-11-01"),local("c","C","2027-02-01")]),[
    {startDate:"2026-10-01",endDate:"2026-11-30"},
    {startDate:"2027-02-01",endDate:"2027-02-28"}
  ]);
});

test("local storage data is not mistaken for empty when malformed", () => {
  assert.throws(() => readLocalAuditSnapshot(storage({"tamafit_staff_calendar_local_first_v1:records":"{oops"})));
});

test("no local records is a valid empty comparison", () => {
  assert.deepEqual(getAuditRanges([]),[]);
  assert.deepEqual(compareBookings({records:[],outbox:[]},[]),[]);
});

test("one Google booking with a different ID cannot hide either local booking", () => {
  const actual = compareBookings({records:[local("local:create-1"),local("local:create-2")],outbox:[]},[local("google-1")]);
  assert.equal(actual.length,2);
  assert.ok(actual.every((item)=>item.kind==="missing"));
});

test("a remote canonical ID is reserved for its local record before content matching", () => {
  const actual = compareBookings({
    records:[local("local:a"),local("google-1")],
    outbox:[]
  },[local("google-1")]);
  assert.equal(actual.length,1);
  assert.equal(actual[0].local.id,"local:a");
});

test("Japanese diagnostic heading remains readable", () => {
  assert.match(renderBookingAuditPanel(), /端末とGoogleの予約照合/);
});

test("different IDs remain distinct even with the same time and honorific variation", () => {
  const result=compareBookings({records:[local("local:pending-creation","森様")],outbox:[{targetId:"local:pending-creation",kind:"create"}]},[local("actual-google-id","森")]);
  assert.equal(result.length,1);
  assert.equal(result[0].kind,"missing");
  assert.equal(result[0].pending,true);
  assert.equal(result[0].overlaps[0].id,"actual-google-id");
});

test("different IDs at the same slot remain separate regardless of names", () => {
  const result=compareBookings({records:[local("local:new","森井")],outbox:[]},[local("actual","森")]);
  assert.equal(result.length,1);
  assert.equal(result[0].kind,"missing");
  assert.equal(result[0].overlaps[0].customerName,"森");
});

test("same ID with equivalent honorific variants is not an error", () => {
  assert.deepEqual(compareBookings({records:[local("id-1"," 森　様 ")],outbox:[]},[local("id-1","森")]),[]);
});

test("overlapping Google time with a different ID is flagged without merging IDs", () => {
  const remote = {...local("another-id","別の予約"),startAt:"2026-11-01T16:30:00",endAt:"2026-11-01T17:30:00"};
  const result=compareBookings({records:[local("local:original","森")],outbox:[]},[remote]);
  assert.equal(result.length,1);
  assert.equal(result[0].kind,"missing");
  assert.equal(result[0].overlaps.length,1);
});

function renderQueue(t, queue, options) {
  const original = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  t.after(() => {
    if (original) Object.defineProperty(globalThis, "localStorage", original);
    else delete globalThis.localStorage;
  });
  Object.defineProperty(globalThis, "localStorage", { configurable: true, value: storage({
    "tamafit_staff_calendar_local_first_v1:outbox": JSON.stringify(queue)
  }) });
  return renderBookingAuditPanel(options);
}

test("details show each pending operation in order without sending or editing it", (t) => {
  const html = renderQueue(t, [
    {kind:"create", input:local("a","新規<例>"), needsReview:true, lastError:"<script>", lastAttemptAt:Date.UTC(2026,11,22,23,5)},
    {kind:"update", before:local("a","変更元"), input:{customerName:"変更先"}, attempts:1, lastError:"通信失敗"},
    {kind:"delete", before:local("b","削除対象")}
  ]);
  assert.match(html, /<details[^>]*>\s*<summary><strong>この端末の未同期操作：3件/);
  assert.doesNotMatch(html, /<details[^>]*open|<script>/);
  assert.match(html, /新規予約.*要確認.*新規&lt;例&gt;.*大林.*最終試行：.*8:05.*&lt;script&gt;.*予約変更.*再送待ち.*変更元.*変更後.*16:00〜17:00.*変更先.*通信失敗.*予約削除.*Google反映未確認.*削除対象/s);
  assert.equal((html.match(/data-action="retry-booking-sync"/g) || []).length, 1);
});

test("expanded queue tolerates missing booking fields and invalid attempt times", (t) => {
  const html = renderQueue(t, [{kind:"delete", lastAttemptAt:"bad"}], {expanded:true});
  assert.match(html, /<details[^>]* open>/);
  assert.match(html, /予約情報なし/);
  assert.doesNotMatch(html, /最終試行/);
});

test("empty queue has no disclosure or retry button", (t) => {
  const html = renderQueue(t, []);
  assert.match(html, /未同期操作：0件/);
  assert.doesNotMatch(html, /<details|retry-booking-sync/);
});
