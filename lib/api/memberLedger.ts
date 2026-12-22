import type { PendingTransactionPayload, TransactionItem } from "@/app/types/transaction";
import type { LotterySubmittedSlip } from "@/app/types/lotterySlip";
import type { Rewards } from "./memberPreview";

const names: Record<string,string[]> = {
  store:["แลกเพชร","Gems store"], wheel:["วงล้อ","Lucky wheel"], coupon:["คูปอง","Coupon"],
  referral:["แนะนำเพื่อน","Referral"], play:["คืนยอดเล่น","Cashback"], loss:["คืนยอดเสีย","Loss rebate"],
  checkin:["เช็กอิน","Check-in"],
};

export function rewardRows(events: Rewards["events"], en: boolean): TransactionItem[] {
  return events.filter(e => e.credits > 0).map(e => {
    const title = names[e.source]?.[en ? 1 : 0] ?? e.source;
    return {
      id: e.id, kind: "promotion", title, promotionName: title + " +" + e.credits + " ฿",
      amount: e.credits, currency: "THB", status: "completed", createdAt: e.at,
      playStartAt: e.at, completedAt: e.at, reference: "MOCK-" + e.id,
    };
  });
}

export function slipLedger(slips: LotterySubmittedSlip[]): {delta: number; rows: TransactionItem[]} {
  const rows: TransactionItem[] = [];
  let delta = 0;
  for (const slip of slips) {
    // Seed history is included in the opening balance.
    if (slip.roundId.startsWith("seed-") || slip.status === "void") continue;
    const stake: TransactionItem = {
      id: slip.id, reference: slip.reference, title: slip.market, kind: "bet", amount: slip.totalStake,
      currency: "THB", createdAt: slip.purchasedAt, status: "completed", betRowType: "bet",
    };
    rows.push(stake);
    delta -= slip.totalStake;
    if (slip.settledAt && slip.winLoss != null && (slip.status === "won" || slip.status === "lost")) {
      const payout = slip.totalStake + slip.winLoss;
      delta += payout;
      rows.push({ ...stake, id: slip.id + "-result", betRowType: "result", amount: payout, createdAt: slip.settledAt });
    }
  }
  return {delta, rows};
}

export function pendingReceipt(payload: PendingTransactionPayload, row?: TransactionItem): PendingTransactionPayload {
  if (!row) return payload;
  return {
    ...payload, referenceId: row.reference, referenceCopyValue: row.reference, transactionAt: row.createdAt,
    rows: payload.rows.map(field => field.labelKey === "pending.rows.reference"
      ? { ...field, value: row.reference }
      : field.labelKey === "pending.rows.transactionAt" ? { ...field, dateTime: row.createdAt } : field),
  };
}

// Relative Bangkok dates keep the demo within the default history window.
export function demoCashierRows(now: Date): TransactionItem[] {
  const today = new Date(now.getTime() + 7 * 3600000);
  const samples: [number, number, number, "deposit" | "withdraw", number, "completed" | "failed", string][] = [
    [5,22,24,"deposit",100,"completed","SLIP"],
    [6,22,14,"withdraw",300,"completed","REQUEST"],
    [11,20,57,"deposit",100,"completed","SLIP"],
    [13,9,42,"withdraw",50,"completed","SLIP"],
    [13,7,35,"withdraw",500,"failed","REQUEST"],
    [13,5,12,"withdraw",100,"failed","REQUEST"],
    [13,0,4,"withdraw",300,"failed","REQUEST"],
    [14,23,27,"withdraw",300,"failed","REQUEST"],
    [14,22,42,"withdraw",300,"failed","REQUEST"],
    [14,22,36,"withdraw",300,"failed","REQUEST"],
    [14,22,32,"withdraw",150,"failed","REQUEST"],
    [14,22,31,"withdraw",100,"failed","REQUEST"],
    [14,22,26,"withdraw",50,"failed","REQUEST"],
    [14,22,24,"withdraw",100,"failed","REQUEST"],
  ];
  return samples.map(([days,hour,minute,kind,amount,status,channel], index) => {
    const createdAt = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(),
      today.getUTCDate() - days, hour - 7, minute)).toISOString();
    const id = "DEMO-CASHIER-" + index;
    return { id, reference: id, title: kind, kind, amount, currency: "THB", status, channel, createdAt };
  });
}
