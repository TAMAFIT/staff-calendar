import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { HistoryV2CalendarRepository } from "../src/services/history-v2-calendar-repository.js";
import { GoogleCalendarRepository } from "../src/services/google-calendar-repository.js";
import { syncHealth, flagEvents } from "../src/sync-health.js";

const booking = { startAt:"2026-12-30T10:00:00", endAt:"2026-12-30T11:00:00",
  customerName:"テスト", trainerId:"tamai", type:"member", duration:60, notes:"" };
const event = { ...booking, id:"google-id", lastUpdated:1234 };
const tick = () => new Promise(resolve => setImmediate(resolve));

async function setup(source) {
  const map = new Map();
  const storage = { getItem:key=>map.get(key) ?? null, setItem:(key,value)=>map.set(key,value), removeItem:key=>map.delete(key) };
  const repo = new HistoryV2CalendarRepository(source, { storage });
  await tick();
  return repo;
}

test("health separates stale reads, offline, pending, review and failed storage", () => {
  const state = {online:true, fetchedAt:500000, now:510000, queue:[]};
  assert.equal(syncHealth(state).level,"normal");
  assert.equal(syncHealth({...state,reading:504000}).level,"warn");
  assert.equal(syncHealth({...state,fetchedAt:1000}).level,"warn");
  assert.match(syncHealth({...state,error:true}).message,/失敗/);
  assert.match(syncHealth({...state,online:false}).message,/オフライン/);
  assert.match(syncHealth({...state,storageError:true}).message,/端末保存に失敗/);
  for (const [ms,level] of [[0,"info"],[5100,"warn"],[30000,"danger"]]) {
    assert.equal(syncHealth({...state,queue:[{createdAt:state.now-ms}]}).level,level);
  }
  const queue = [{targetId:"local",needsReview:true,lastError:"二重登録"}];
  assert.equal(syncHealth({...state,queue}).level,"danger");
  const flags = flagEvents([event,{...event,id:"local"}],queue);
  assert.equal(flags[0].syncLabel,undefined);
  assert.equal(flags[1].syncLabel,"重複の可能性");
});

test("a failed storage write cancels the booking before any POST", async () => {
  let sent = 0;
  const repo = await setup({createEvent:async()=>{sent++;return event;}});
  const write = repo.storage.setItem;
  repo.storage.setItem = (k,v)=>{if(k===repo.outboxKey)throw Error("quota"); write(k,v);};
  assert.throws(()=>repo.createEventOptimistic(booking),/保存/);
  await tick();
  assert.equal(repo.storageError,true);
  assert.equal(repo.records.length+repo.history.length+repo.outbox.length+sent,0);
  assert.equal(repo.storage.getItem(repo.recordsKey) || "[]","[]");
});

test("an interrupted create recovers by ID without an extra POST", async () => {
  let attempts = 0;
  let id;
  const repo = await setup({
    createEvent: async (_,options)=>{attempts++;id=options.mutationId;throw Error("lost");},
    listEvents: async()=>[{...event,creationId:id}]
  });
  repo.createEventOptimistic(booking);
  await tick();
  clearTimeout(repo.retryTimer);
  assert.equal((await repo.retryPendingNow()).succeeded,1);
  assert.equal(attempts,1);
  assert.equal(repo.outbox.length,0);
  assert.deepEqual(repo.records.map(item=>item.id),[event.id]);
});

test("ambiguous creation IDs cannot be auto-merged", async () => {
  const repo = await setup({createEvent:async()=>{throw Error("lost");},
    listEvents:async()=>[event,{...event,id:"other"}].map(e=>({...e,creationId:repo.outbox[0].id}))});
  repo.createEventOptimistic(booking);
  await tick();
  clearTimeout(repo.retryTimer);
  assert.equal((await repo.retryPendingNow()).status,"review");
  assert.equal(repo.outbox.length,1);
});

test("concurrent edit is held for review, never rolled back or retried automatically", async () => {
  const versions=[];
  const repo=await setup({updateEventWithHistory:async(id,data,opts)=>{
    versions.push(opts.expectedUpdated);
    throw Object.assign(Error("conflict"),{code:"VERSION_CONFLICT",retryable:false});
  }});
  repo.upsertRecord(event);
  repo.updateEventOptimistic(event.id,{...booking,customerName:"保留"});
  await tick();
  await repo.syncNow();
  assert.deepEqual(versions,[1234]);
  assert.equal(repo.outbox[0].needsReview,true);
  assert.equal(repo.records[0].customerName,"保留");
});

test("queued changes use Google's new version after each confirmed write", async () => {
  const versions=[];
  const repo=await setup({updateEventWithHistory:async(id,data,opts)=>{
    versions.push(opts.expectedUpdated);return {event:{...event,lastUpdated:100+versions.length}};
  }});
  repo.upsertRecord(event);
  repo.updateEventOptimistic(event.id,booking);
  repo.updateEventOptimistic(event.id,booking);
  await tick();
  assert.deepEqual(versions,[1234,101]);
  assert.equal(repo.outbox.length,0);
});

test("invalid responses never overwrite cached bookings with empty lists",async()=>{
  const source=new GoogleCalendarRepository({endpoint:"https://script.google.com/macros/s/mock/exec",
    fetchImpl:async()=>Response.json({status:"success"})});
  const repo=await setup(source);
  repo.upsertRecord(event);
  await assert.rejects(repo.refreshEvents("2026-12-30","2026-12-30"));
  assert.equal(repo.records.length,1);
  assert.equal(repo.lastFetch("2026-12-30","2026-12-30"),0);
  assert.equal([...repo.readStatus.values()][0].error,true);
  assert.equal(source.metrics.length,1);
  assert.ok(!JSON.stringify(source.metrics).includes("テスト"));
});

function gas() {
  const env = vm.createContext({console, Utilities:{formatDate:date=>new Date(+date+32400000).toISOString().slice(0,19)}});
  vm.runInContext(fs.readFileSync(new URL("../gas/Code.gs", import.meta.url),"utf8"),env);
  return env;
}

test("GAS attaches the creation ID on the first write and recognizes a partial success",()=>{
  const env=gas(), events=[];
  env.staffCalendar_=()=>({
    getEvents:()=>events,
    createEvent:(title,start,end,options)=>{
      const row={getDescription:()=>options.description,isRecurringEvent:()=>false};
      events.push(row);return row;
    }
  });
  env.staffSerializeEvent_=e=>({...event,creationId:env.staffReadMetadata_(e.getDescription()).creationId});
  env.staffBumpCacheVersion_=()=>{throw Error("interrupted");};
  assert.throws(()=>env.staffCreateEvent_(booking,"store","op1"),/interrupted/);
  const retry=env.staffCreateEvent_(booking,"store","op1");
  assert.equal(retry.event.creationId,"op1");
  assert.equal(events.length,1);
});

test("GAS blocks stale edits and deletions before writing to Calendar",()=>{
  const env=gas();
  env.staffCalendar_=()=>({getEventById:()=>({})});
  env.staffSerializeEvent_=()=>event;
  const conflict=e=>e.staffCode==="VERSION_CONFLICT";
  assert.throws(()=>env.staffUpdateEvent_("id",booking,"store","op",1233), conflict);
  assert.throws(()=>env.staffDeleteEvent_("id","store","op",1233), conflict);
  assert.doesNotThrow(()=>env.staffCheckVersion_(event,1234));
});

test("GAS batches changed snapshots and skips unchanged writes on a second read",()=>{
  const env=gas(), values={};
  let batches=0,reads=0;
  env.LockService={getScriptLock:()=>({tryLock:()=>true,releaseLock:()=>{}})};
  env.PropertiesService={getScriptProperties:()=>({
    getProperties:()=>{reads++;return {...values};},
    setProperties:v=>{batches++;Object.assign(values,v);},
    setProperty:(k,v)=>{values[k]=v;}
  })};
  env.staffSnapshotKey_=id=>"tamafit_staff_calendar_snapshot_"+id;
  const events=Array.from({length:60},(_,i)=>({...event,id:String(i)}));
  for(let i=0;i<2;i++) env.staffReconcileDirectChanges_(events,"2026-12-01","2026-12-31");
  assert.equal(reads,2);
  assert.equal(batches,1);
  assert.equal(Object.keys(values).length,61);
});

import { WriteVerification } from "../src/services/write-verification.js";

test("a late empty list cannot hide a confirmed booking", async () => {
  let finish;
  const repo=await setup({listEvents:()=>new Promise(resolve=>{finish=resolve;}),createEvent:async()=>event});
  const list=repo.refreshEvents("2026-12-30","2026-12-30");
  repo.createEventOptimistic(booking);
  await tick();
  finish([]);
  await list;
  assert.equal(repo.records[0].id,event.id);
  assert.equal(repo.lastFetch("2026-12-30","2026-12-30"),0);
});

test("missing Google ID survives a reload as a visible warning until verified", async () => {
  const repo=await setup({});
  const check=new WriteVerification({getEvent:async()=>null},repo.storage,"checks",()=>{});
  check.track({kind:"create"},event);
  await check.check();
  const resumed=new WriteVerification({getEvent:async()=>event},repo.storage,"checks",()=>{});
  assert.equal(syncHealth({online:true,checks:[...resumed.items.values()]}).level,"danger");
  assert.equal(flagEvents([event],[],resumed.items)[0].syncLabel,"反映要確認");
  await resumed.check(true);
  assert.equal(resumed.items.size,0);
});

test("a read error is not proof of deletion and no mutation is sent",async()=>{
  const repo=await setup({});
  const source={getEvent:async()=>{throw Error("offline");}};
  const check=new WriteVerification(source,repo.storage,"checks",()=>{});
  check.track({kind:"delete",before:event});
  await check.check();
  assert.match(check.items.get(event.id).issue,/通信エラー/);
  source.getEvent=async()=>{throw Error("予約が見つかりませんでした。");};
  await check.check();
  assert.equal(check.items.size,0);
});

test("an earlier readback cannot acknowledge a subsequent edit",async()=>{
  let finish;
  const repo=await setup({});
  const check=new WriteVerification({getEvent:()=>new Promise(resolve=>{finish=resolve;})},repo.storage,"checks",()=>{});
  check.track({kind:"create"},event);
  const first=check.check();
  check.track({kind:"update"},{...event,customerName:"変更後"});
  finish(event);
  await first;
  assert.equal(check.items.get(event.id).customerName,"変更後");
});

test("GAS verification reads skip the 20-second list cache",()=>{
  const env=gas();
  env.staffDayStart_=()=>new Date(1);
  env.staffDayAfter_=()=>new Date(2);
  env.CacheService={getScriptCache:()=>({get:()=>'["cached"]',put:()=>{}})};
  env.staffCacheVersion_=()=>1;
  env.staffCalendar_=()=>({getEvents:()=>[event]});
  env.staffSerializeEvent_=e=>e;
  env.staffReconcileDirectChanges_=()=>{};
  assert.equal(env.staffListEvents_("day","day")[0],"cached");
  assert.equal(env.staffListEvents_("day","day",true)[0].id,event.id);
});

test("overlapping refreshes coalesce and failed requests can be retried",async()=>{
  let count=0;
  const repo=await setup({ listEvents:async()=>{if(++count===1) throw Error("timeout"); return [event];} });
  const refresh=()=>repo.refreshEvents("2026-12-30","2026-12-30");
  await Promise.allSettled([refresh(),refresh()]);
  assert.equal(count,1);
  await refresh();
  assert.equal(count,2);
  assert.equal([...repo.readStatus.values()][0].error,false);
});

test("timeout on a write leaves a single attempt pending for guarded retry", async()=>{
  let calls=0;
  const source=new GoogleCalendarRepository({ endpoint:"https://script.google.com/macros/s/mock/exec",
    fetchImpl:async()=>{calls++; throw new DOMException("timeout","AbortError");} });
  await assert.rejects(source.createEvent(booking,{mutationId:"key"}),e=>e.retryable && /30秒/.test(e.message));
  assert.equal(calls,1);
});


test("a stale tab cannot erase a newer queue during background refresh", async()=>{
  const repo = await setup({listEvents:async()=>[]});
  const newer = JSON.stringify([{id:"pending-in-other-tab",kind:"create",input:booking}]);
  repo.storage.setItem(repo.outboxKey,newer);
  await repo.refreshEvents("2026-12-30","2026-12-30");
  assert.equal(repo.storage.getItem(repo.outboxKey),newer);
  assert.throws(()=>repo.createEventOptimistic(booking),/別の画面/);
  assert.equal((await repo.syncNow()).status,"review");
  assert.equal(repo.storageError,true);
});

test("a malformed queue is retained for recovery instead of replaced on startup", async()=>{
  const data = new Map([["test:outbox","[invalid"]]);
  const repo=new HistoryV2CalendarRepository({},{
    storageKey:"test",storage:{ getItem:key=>data.get(key)??null, setItem:(key,v)=>data.set(key,v) }
  });
  await tick();
  assert.equal(data.get("test:outbox"),"[invalid");
  assert.equal(repo.storageError,true);
});

test("a normal creation and a subsequent delete are confirmed by ID",async()=>{
  const repo=await setup({});
  const seen=[];
  const check=new WriteVerification({getEvent:async id=>{seen.push(id);return seen.length===1?event:null;}},repo.storage,"checks",()=>{});
  check.track({kind:"create"},event);
  await check.check();
  assert.equal(check.items.size,0);
  check.track({kind:"delete",before:event});
  await check.check();
  assert.deepEqual(seen,[event.id,event.id]);
  assert.equal(check.items.size,0);
});
