"use client";

import { useMemberSlips } from "./pendingSlipRange";
import { useState } from "react";
import { demoCashierRows, slipLedger } from "@/lib/api/memberLedger";
import { isMockMode } from "@/lib/api/mock";
import { useMemberSession } from "./memberSession";
import type { TransactionItem } from "@/app/types/transaction";
import { useAuth } from "@/app/components/auth/AuthProvider";

export function useMemberHistory() {
  const { user } = useAuth();
  const feature = !!user;
  const { data, update } = useMemberSession<TransactionItem[]>(
    feature && user && isMockMode() ? "cashier-preview:" + user.id : null, [],
    rows => Array.isArray(rows) && rows.every(row => row?.status === "pending" &&
      typeof row.reference === "string" && row.reference.startsWith("MOCK-") && Number.isFinite(row.amount)),
  );
  const slips = useMemberSlips(feature && !!user && isMockMode());
  const ledger = slipLedger(slips.data ?? []);
  const [samples] = useState(() => isMockMode() ? demoCashierRows(new Date()) : []);
  return {
    feature, pending: data, ledger, cashierRows: feature && user && isMockMode() ? [...data, ...samples] : [],
    record(kind: "deposit" | "withdraw", amount: number) {
      if (!feature || !user || !isMockMode()) return;
      const id = crypto.randomUUID();
      const row: TransactionItem = {
        id, reference: "MOCK-" + id, title: kind, kind, amount, status: "pending",
        channel: kind === "deposit" ? "SLIP" : "BANK", currency: "THB", createdAt: new Date().toISOString(),
      };
      void update(current => [row, ...current]);
      return row;
    },
  };
}
