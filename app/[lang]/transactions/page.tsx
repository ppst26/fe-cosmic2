"use client";

import React, { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "@/lib/i18n/navigation";
import type { TransactionKind } from "@/app/types/transaction";
import { TransactionsPageContent } from "@/app/components/transactions/TransactionsPageContent";
import { LoggedInStandaloneShell } from "@/components/layout/LoggedInStandaloneShell";
import { useAuth } from "@/context/AuthContext";
import { parseTransactionKind, transactionsHref } from "@/lib/transactionRoutes";

function TransactionsPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isLoggedIn, isLoading } = useAuth();

  const activeKind = parseTransactionKind(searchParams.get("kind"));

  useEffect(() => {
    if (isLoading) return;
    if (!isLoggedIn) {
      router.replace("/");
    }
  }, [isLoggedIn, isLoading, router]);

  const handleSelectKind = (kind: TransactionKind) => {
    router.replace(transactionsHref(kind), { scroll: false });
  };

  if (isLoading || !isLoggedIn) {
    return null;
  }

  return (
    <LoggedInStandaloneShell title="ประวัติการทำรายการ" breadcrumbLabel="ประวัติธุรกรรม">
      <TransactionsPageContent
        activeKind={activeKind}
        onSelectKind={handleSelectKind}
        isAuthenticated={isLoggedIn}
      />
    </LoggedInStandaloneShell>
  );
}

export default function TransactionsPage() {
  return (
    <Suspense
      fallback={
        <div className="py-16 text-center text-sm text-zinc-500">กำลังโหลด...</div>
      }
    >
      <TransactionsPageInner />
    </Suspense>
  );
}
