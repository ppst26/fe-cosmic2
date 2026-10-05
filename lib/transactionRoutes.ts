import type { TransactionKind } from "@/app/types/transaction";

export function transactionsHref(kind: TransactionKind): string {
  if (kind === "deposit") return "/transactions";
  return `/transactions?kind=${kind}`;
}

export function parseTransactionKind(param: string | null): TransactionKind {
  if (param === "withdraw" || param === "promotion" || param === "bet") {
    return param;
  }
  return "deposit";
}
