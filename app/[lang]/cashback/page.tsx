"use client";

import React, { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "@/lib/i18n/navigation";
import type { CashbackTabId } from "@/app/data/cashbackMockData";
import { CashbackPageContent } from "@/app/components/cashback/CashbackPageContent";
import { LoggedInStandaloneShell } from "@/components/layout/LoggedInStandaloneShell";
import { useAuth } from "@/context/AuthContext";

function CashbackPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isLoggedIn, isLoading } = useAuth();

  const tabParam = searchParams.get("tab");
  const initialTab: CashbackTabId = tabParam === "loss" ? "loss" : "play";

  useEffect(() => {
    if (isLoading) return;
    if (!isLoggedIn) {
      router.replace("/");
    }
  }, [isLoggedIn, isLoading, router]);

  if (isLoading || !isLoggedIn) {
    return null;
  }

  return (
    <LoggedInStandaloneShell title="คืนยอด" breadcrumbLabel="คืนยอด" activeCat="home">
      <CashbackPageContent initialTab={initialTab} />
    </LoggedInStandaloneShell>
  );
}

export default function CashbackPage() {
  return (
    <Suspense fallback={null}>
      <CashbackPageInner />
    </Suspense>
  );
}
