"use client";

import { useWallet } from "./account";
import { useMemberPreview } from "./memberPreview";
import { useMemberHistory } from "./memberHistory";
import { availableFunds } from "@/lib/api/memberPreview";

export function useMemberWallet() {
  const wallet = useWallet();
  const rewards = useMemberPreview();
  const history = useMemberHistory();
  const extra = rewards.feature ? rewards.data.credits + history.ledger.delta : 0;
  const reserved = history.pending.filter(row => row.kind === "withdraw" && row.status === "pending")
    .reduce((sum,row) => sum + row.amount, 0);
  return {
    ...wallet,
    data: wallet.data && extra ? { ...wallet.data, amount: wallet.data.amount + extra } : wallet.data,
    rewards, history,
    available: (limit?: number | null) => !rewards.feature ? limit ?? 0 : wallet.data && limit != null
      ? availableFunds(wallet.data.amount, limit, extra, reserved) : 0,
  };
}
