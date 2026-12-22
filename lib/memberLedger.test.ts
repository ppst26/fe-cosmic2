import test from "node:test";
import assert from "node:assert/strict";
import { postReward, redeem, initialRewards, availableFunds } from "./api/memberPreview";
import { demoCashierRows, slipLedger, pendingReceipt, rewardRows } from "./api/memberLedger";
import { buildPendingDepositPayload, buildPendingWithdrawPayload } from "../app/data/pendingTransactionMockData";
import { buildDemoSlips } from "./lottery/mockSlipSeed";

test("cashier history groups samples by Bangkok day across a year boundary", () => {
  const rows = demoCashierRows(new Date("2027-01-01T17:01:00Z"));
  assert.equal(rows[0].createdAt, "2026-12-28T15:24:00.000Z");
  assert.equal(rows.filter(r => r.kind === "deposit").length, 2);
  assert.equal(rows.filter(r => r.kind === "withdraw" && r.status === "completed").length, 2);
  assert.equal(rows.some(r => r.status === "pending"), false);
});

const at = "2026-12-21T17:02:00.000Z";

test("wallet, available funds and transaction history use one credit per reward", () => {
  const change = (s: typeof initialRewards) => redeem(s, 500);
  const state = postReward({...initialRewards, gems: 600}, change, "store", "1", at);
  assert.equal(postReward(state, change, "store", "1", at), state);
  assert.equal(state.gems, 100);
  assert.equal(state.credits, 50);
  assert.equal(rewardRows(state.events, true)[0].amount, 50);
  assert.equal(availableFunds(12450, 12000, state.credits, 200), 11850);
  assert.equal(availableFunds(50, 100, 0, 80), 0);
});

test("pending dialogs and history use the same time, copy value and reference", () => {
  for (const payload of [buildPendingDepositPayload(150),buildPendingWithdrawPayload(150)]) {
    const row = pendingReceipt(payload, {
      id:"1", reference:"MOCK-1", title:"Demo", amount:150, kind:payload.kind,
      currency:"THB", status:"pending", createdAt:at,
    });
    assert.equal(row.referenceId, "MOCK-1");
    assert.equal(row.referenceCopyValue, row.referenceId);
    assert.equal(row.transactionAt, at);
    assert.equal(row.rows.find(f => f.labelKey === "pending.rows.reference")?.value, row.referenceId);
    assert.equal(row.rows.find(f => f.labelKey === "pending.rows.transactionAt")?.dateTime, at);
    assert.equal(pendingReceipt(payload), payload);
  }
});

test("new slips affect wallet once, settled payouts replace pending amounts and void reverses", () => {
  const seeds = buildDemoSlips(new Date(at));
  assert.equal(slipLedger(seeds).delta, 0);
  const slip = {...seeds[0], roundId:"current", totalStake: 70};
  assert.equal(slipLedger([slip]).delta, -70);
  assert.equal(slipLedger([{...slip, status:"void"}]).delta, 0);
  const result = slipLedger([{...slip, status:"won", settledAt:at, winLoss:120}]);
  assert.equal(result.delta,120);
  assert.deepEqual(result.rows.map(row => row.amount),[70,190]);
});
