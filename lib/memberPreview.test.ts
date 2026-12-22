import test from "node:test";
import assert from "node:assert/strict";
import { rewardsAt, validRewards, bangkokDay, weekDay, initialRewards, redeem, spin, checkIn, milestone, redemptionBlock, benefitValue } from "./api/memberPreview";
import { maskedAccount, validBankDeposit } from "./cashierLimits";
import { buildDemoSlips } from "./lottery/mockSlipSeed";
import { previewSlips, rejectedSlip, selectMemberSlips } from "./lottery/memberSlips";
import type { LotterySubmittedSlip } from "@/app/types/lotterySlip";

test("bank limits and masking", () => {
  assert.deepEqual([99,100,1000000,1000001,101.5,NaN].map(validBankDeposit),[false,true,true,false,false,false]);
  assert.equal(maskedAccount("123-4-56789-0"), "•••• 7890");
});

test("check-in follows midnight in Bangkok, including a week boundary", () => {
  const before = bangkokDay(Date.parse("2026-01-04T16:59:59Z"));
  const after = bangkokDay(Date.parse("2026-01-04T17:00:00Z"));
  assert.equal(weekDay(before),7);
  assert.equal(weekDay(after),1);
  let state = checkIn(initialRewards,before,20);
  assert.equal(checkIn(state,before,20),state);
  assert.equal(milestone(state,7,20), state);
  for (let i=0;i<6;i++) state = checkIn(state,after+i,5);
  const paid = milestone(state,7,20);
  assert.equal(paid.gems,initialRewards.gems+70);
  assert.equal(milestone(paid,7,20),paid);
});

test("mock member reward balance and redemption limits", () => {
  const row = {id:"1",atLabel:"now",amount:"3",prizeKind:"gems",method:"gems",prizeName:"gems"} as const;
  assert.equal(spin(initialRewards,{...row,method:"ticket"}),initialRewards);
  const next = spin(initialRewards,row);
  assert.equal(next.gems,6.5);
  assert.equal(spin(next,row),next);
  assert.equal(redemptionBlock(next,500),"balance");
  const rich = {...initialRewards,gems:1500};
  assert.equal(redemptionBlock({...rich, weeklyUsed:5},500),"week");
  const paid = redeem(rich,500);
  assert.equal(paid.gems,1000);
  assert.equal(redemptionBlock(paid,500),"day");
  assert.equal(redeem(paid,500),paid);
  assert.equal(benefitValue("deposit-condition",3),"108,000");
  assert.equal(benefitValue("maintain-turnover",2),"1,000");
});

test("all includes void slips, settled only wins and losses, date filters purchase time", () => {
  const records = ["submitted","won","lost","void","won"].map((status,i)=>({
    id:String(i), status, market:i===4?"c":i%2?"a":"b", totalStake:10, purchasedAt:new Date(i*1000).toISOString(),
  })) as unknown as LotterySubmittedSlip[];
  const all = selectMemberSlips(records,"all",["a","b"],"",{});
  assert.deepEqual(all.counts,[1,2,4]);
  assert.deepEqual(all.rows.map(row=>row.id),["3","2","1","0"]);
  const wins = selectMemberSlips(records,"all",[],"won",{to:new Date(3000).toISOString()});
  assert.deepEqual(wins.counts,all.counts);
  assert.equal(wins.summary.totalStake,10);
  assert.equal(selectMemberSlips(records,"history",["a"],"",{}).rows.length,1);
});

test("Bangkok quota rollover preserves cumulative check-ins and credits", () => {
  const sun = bangkokDay(Date.parse("2026-01-04T16:59:59Z"));
  const sat = rewardsAt({ ...initialRewards, gems: 2000, days: [sun - 1] }, sun - 1);
  const paid = redeem(sat, 500);
  assert.equal(paid.credits, 50);
  assert.equal(redeem(paid, 500), paid);
  const next = rewardsAt(paid, sun);
  assert.equal(next.dailyUsed, 0);
  assert.equal(next.weeklyUsed, 1);
  const monday = rewardsAt(redeem(next, 500), sun + 1);
  assert.equal(monday.weeklyUsed, 0);
  assert.equal(monday.credits, 100);
  assert.deepEqual(monday.days, sat.days);
  assert.ok(validRewards(JSON.parse(JSON.stringify(monday))));
  assert.ok(!validRewards({ gems: 100 }));
});

test("only demo slips get supplementary history and rejected details", () => {
  const seeds = buildDemoSlips(new Date());
  const rows = seeds.flatMap(previewSlips);
  assert.deepEqual(selectMemberSlips(rows, "all", [], "", {}).counts, [2,10,15]);
  assert.equal(rows.filter(rejectedSlip).length, 2);
  assert.equal(new Set(rows.map(row => row.id)).size, 15);
  assert.equal(selectMemberSlips(rows, "pending", [], "", {}).summary.totalStake, 290);
  const elapsed = seeds.map(s => s.market==="yiki-5" && s.status==="submitted" ? {...s,status:"lost" as const} : s);
  assert.deepEqual(selectMemberSlips(elapsed.flatMap(previewSlips), "all", [], "", {}).counts, [2,10,15]);
  for (const slip of seeds) {
    const actual = { ...slip, reference: "actual" };
    assert.deepEqual(previewSlips(actual), [actual]);
  }
});
