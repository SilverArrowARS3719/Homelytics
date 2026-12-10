import assert from "node:assert/strict";
import { DemoRepository } from "../src/lib/data/demo/demo-repository";
import { addDays, startOfWeek, todayString, weekday } from "../src/lib/dates";

async function rejects(p: Promise<unknown>, code: string, label: string) {
  try { await p; } catch (e) { const err = e as { code?: string; message?: string }; assert.equal(err.code, code, `${label}: expected ${code}, got ${err.code} (${err.message})`); console.log("ok  ", label); return; }
  assert.fail(`${label}: expected ${code} but it succeeded`);
}
const ok = (label: string) => console.log("ok  ", label);

(async () => {
  const P = "m_maya", ARI = "m_ari", NOOR = "m_noor", KAI = "m_kai";
  const t = todayString();
  const week = startOfWeek(t);

  /* ---------- 1/2/3 family + profiles ---------- */
  const r = new DemoRepository();
  r.reset({ mode: "blank", starters: true, householdName: "The Tan Family" });
  assert.equal((await r.listMembers()).length, 0);
  assert.equal((await r.getHousehold()).name, "The Tan Family"); ok("blank household created with family name");
  await rejects(r.createMember({ name: "", role: "parent", age: null, avatar: "🌻", color: "sun" }, "setup"), "VALIDATION", "member needs a name");
  await rejects(r.createMember({ name: "Zoe", role: "child", age: null, avatar: "🦊", color: "sky" }, "setup"), "VALIDATION", "child needs an age");
  await rejects(r.createMember({ name: "Zoe", role: "child", age: 42, avatar: "🦊", color: "sky" }, "setup"), "VALIDATION", "child age must be 1-19");
  const mum = await r.createMember({ name: "Mei", role: "parent", age: 33, avatar: "🌻", color: "sun" }, "setup");
  assert.equal(mum.age, null); ok("parent created (age not stored for parents)");
  const zoe = await r.createMember({ name: "Zoe", role: "child", age: 7, avatar: "🦊", color: "sky" }, "setup");
  await r.updateMember(zoe.id, { name: "Zoë", age: 8 }, mum.id);
  const zoe2 = (await r.listMembers()).find((m) => m.id === zoe.id)!;
  assert.equal(zoe2.name, "Zoë"); assert.equal(zoe2.age, 8); ok("parent edits child name + age");
  await rejects(r.updateMember(zoe.id, { age: 0 }, mum.id), "VALIDATION", "edited age validated");
  await r.updateMember(zoe.id, { avatar: "🐼", color: "berry" }, zoe.id);
  assert.equal((await r.listMembers()).find((m) => m.id === zoe.id)!.avatar, "🐼"); ok("child edits own avatar/colour");
  await rejects(r.updateMember(zoe.id, { name: "Boss" }, zoe.id), "FORBIDDEN", "child cannot rename self");
  await rejects(r.updateMember(zoe.id, { age: 18 }, zoe.id), "FORBIDDEN", "child cannot change own age");
  await rejects(r.updateMember(mum.id, { avatar: "🐙" }, zoe.id), "FORBIDDEN", "child cannot edit another profile");
  await rejects(r.createMember({ name: "X", role: "child", age: 5, avatar: "🐙", color: "sky" }, zoe.id), "FORBIDDEN", "child cannot create members");
  assert.ok((await r.listChores()).length > 0); ok("starter chores kept for a blank household");

  /* ---------- 5 eligibility ---------- */
  const d = new DemoRepository(); d.reset();
  // Kai (6) is below the bathroom chore's 12+ hint
  await rejects(d.assignChore({ choreId: "ch_bathroom", assigneeId: KAI, dueDate: t }, P), "NOT_ELIGIBLE", "age hint blocks a young child");
  const bath = await d.getChore("ch_bathroom");
  await d.updateChore("ch_bathroom", { eligibility: { ...bath.eligibility, allowedMemberIds: [KAI] } }, P);
  await d.assignChore({ choreId: "ch_bathroom", assigneeId: KAI, dueDate: addDays(t, 20) }, P); ok("parent 'always suitable' overrides the age hint");
  const tidy = await d.getChore("ch_bedroom");
  await d.updateChore("ch_bedroom", { eligibility: { ...tidy.eligibility, blockedMemberIds: [NOOR] } }, P);
  await rejects(d.assignChore({ choreId: "ch_bedroom", assigneeId: NOOR, dueDate: addDays(t, 20) }, P), "NOT_ELIGIBLE", "parent 'not suitable' blocks even an old-enough child");
  await d.planWeek(addDays(week, 7), P);
  const nextWeek = await d.listAssignments({ from: addDays(week, 7), to: addDays(week, 13) });
  assert.ok(!nextWeek.some((a) => a.choreId === "ch_bedroom" && a.assigneeId === NOOR)); ok("auto-plan respects 'not suitable'");
  await rejects(d.updateChore("ch_bedroom", { name: "x" }, NOOR), "FORBIDDEN", "child cannot edit chores/eligibility");

  /* ---------- chores: create / edit / recurrence / delete ---------- */
  const c = new DemoRepository(); c.reset();
  await rejects(c.createChore({ name: " ", description: "", room: "Kitchen", effortPoints: 2, rewardPoints: 5, estimatedMinutes: null, eligibility: { suggestedMinAge: null, allowedMemberIds: [], blockedMemberIds: [] }, checklist: [{ text: "x" }], recurrence: { kind: "none", days: [], startsOn: t, endsOn: null }, requiresReview: true, evidenceRequired: false }, P), "VALIDATION", "chore needs a name");
  await rejects(c.createChore({ name: "Big", description: "", room: "Kitchen", effortPoints: 11, rewardPoints: 5, estimatedMinutes: null, eligibility: { suggestedMinAge: null, allowedMemberIds: [], blockedMemberIds: [] }, checklist: [{ text: "x" }], recurrence: { kind: "none", days: [], startsOn: t, endsOn: null }, requiresReview: true, evidenceRequired: false }, P), "VALIDATION", "effort limited to 1-10");
  const targetDay = weekday(addDays(week, 9)); // a weekday in next week
  const weekly = await c.createChore({ name: "Sweep porch", description: "", room: "Outdoors", effortPoints: 2, rewardPoints: 10, estimatedMinutes: 10, eligibility: { suggestedMinAge: null, allowedMemberIds: [], blockedMemberIds: [] }, checklist: [{ text: "Leaves swept" }, { text: "Broom away" }], recurrence: { kind: "weekly", days: [targetDay], startsOn: t, endsOn: null }, requiresReview: true, evidenceRequired: false }, P);
  assert.equal(weekly.checklist.length, 2); ok("chore created with checklist");
  await c.updateChore(weekly.id, { name: "Sweep the porch", checklist: [{ text: "Leaves swept" }, { text: "Mat shaken" }] }, P);
  const edited = await c.getChore(weekly.id);
  assert.equal(edited.name, "Sweep the porch"); assert.equal(edited.checklist[0].id, weekly.checklist[0].id); ok("chore edited; unchanged checklist items keep their ids");
  const nw = addDays(week, 7);
  await c.planWeek(nw, P);
  const porch = (await c.listAssignments({ from: nw, to: addDays(nw, 6) })).filter((a) => a.choreId === weekly.id);
  assert.equal(porch.length, 1); assert.equal(weekday(porch[0].dueDate), targetDay); ok("weekly chore planned once, on its day");
  await c.setRecurrenceStatus(weekly.id, "paused", P);
  await c.planWeek(addDays(week, 14), P);
  assert.equal((await c.listAssignments({ from: addDays(week, 14), to: addDays(week, 20) })).filter((a) => a.choreId === weekly.id).length, 0); ok("paused schedule is not planned");
  await c.setRecurrenceStatus(weekly.id, "active", P);
  await c.planWeek(addDays(week, 14), P);
  assert.equal((await c.listAssignments({ from: addDays(week, 14), to: addDays(week, 20) })).filter((a) => a.choreId === weekly.id).length, 1); ok("resumed schedule is planned again");
  await c.archiveChore(weekly.id, P);
  assert.ok(!(await c.listChores()).some((x) => x.id === weekly.id)); ok("deleted chore leaves the chore list");
  const live = (await c.listAssignments({ from: t })).filter((a) => a.choreId === weekly.id && a.status !== "cancelled");
  assert.equal(live.length, 0); ok("deleting cancels upcoming assignments");
  await c.planWeek(addDays(week, 21), P);
  assert.equal((await c.listAssignments({ from: addDays(week, 21), to: addDays(week, 27) })).filter((a) => a.choreId === weekly.id && a.status !== "cancelled").length, 0); ok("deleted chore is never planned again");
  assert.ok((await c.getChore(weekly.id)).archived); ok("deleted chore still resolvable for history");

  /* ---------- rewards: catalogue can be redeemed again ---------- */
  const w = new DemoRepository(); w.reset();
  const before = await w.getBalance(ARI); // 180
  for (let i = 0; i < 2; i++) {
    const rd = await w.requestRedemption("rw_screen", ARI); // 60
    await w.decideRedemption({ redemptionId: rd.id, decision: "approve" }, P);
    await w.decideRedemption({ redemptionId: rd.id, decision: "fulfil" }, P);
  }
  assert.equal(await w.getBalance(ARI), before - 120); ok("catalogue reward redeemable again after fulfilment, each spend once");
  const goalRd = await w.adjustPoints({ memberId: ARI, delta: 300, reason: "test top-up" }, P).then(() => w.requestRedemption("rw_headphones", ARI));
  await w.decideRedemption({ redemptionId: goalRd.id, decision: "approve" }, P);
  await w.decideRedemption({ redemptionId: goalRd.id, decision: "fulfil" }, P);
  await rejects(w.requestRedemption("rw_headphones", ARI), "INVALID_STATE", "personal goal redeems only once");
  await rejects(w.requestRedemption("rw_headphones", NOOR), "FORBIDDEN", "another child's goal can't be redeemed");
  const rq = await w.requestReward({ title: "Zoo trip", description: "" }, NOOR);
  await w.decideRewardRequest({ requestId: rq.id, decision: "reject", reason: "Not this month, maybe in spring!" }, P);
  assert.equal((await w.listRewardRequests({ memberId: NOOR })).find((x) => x.id === rq.id)!.decisionReason, "Not this month, maybe in spring!"); ok("rejected reward keeps its reason for the child");
  const cancelRd = await w.requestRedemption("rw_dinner", NOOR);
  await rejects(w.cancelRedemption(cancelRd.id, ARI), "FORBIDDEN", "only the requester can cancel");
  await w.cancelRedemption(cancelRd.id, NOOR); ok("child cancels own waiting redemption");

  console.log("\nALL PROFILE / CHORE / REWARD CHECKS PASSED");
})().catch((e) => { console.error("FAILED:", e); process.exit(1); });
