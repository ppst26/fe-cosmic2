"use client";

import React, { Suspense } from "react";
import type { TransactionKind } from "@/app/types/transaction";
import { TransactionsPageContent } from "@/app/components/transactions/TransactionsPageContent";
import { LoggedInStandaloneShell } from "@/components/layout/LoggedInStandaloneShell";
import { useAuth } from "@/app/components/auth/AuthProvider";
import { useUrlTab } from "@/app/hooks/useUrlTab";
import { useT } from "@/lib/i18n/I18nProvider";
import { parseTransactionKind } from "@/lib/transactionRoutes";

function TransactionsPageInner() {
  const { isAuthenticated } = useAuth();
  const t = useT("transactions");

  /** สลับประเภททันที (state) แล้วค่อยสะท้อนลง URL ด้วย history.replaceState — ไม่รอ navigation */
  const [activeKind, handleSelectKind] = useUrlTab<TransactionKind>("kind", parseTransactionKind, "deposit");

  return (
    <LoggedInStandaloneShell title={t("title")} breadcrumbLabel={t("title")}>
      <TransactionsPageContent
        activeKind={activeKind}
        onSelectKind={handleSelectKind}
        isAuthenticated={isAuthenticated}
      />
    </LoggedInStandaloneShell>
  );
}

export default function TransactionsPage() {
  const t = useT("transactions");
  return (
    <Suspense
      fallback={
        <div className="py-16 text-center text-sm text-zinc-500">{t("pageLoading")}</div>
      }
    >
      <TransactionsPageInner />
    </Suspense>
  );
}
