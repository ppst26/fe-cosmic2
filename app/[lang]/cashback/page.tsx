"use client";

import { useFeatureChromeMode } from "@/components/layout/FeatureChromeContext";
import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import type { CashbackTabId } from "@/app/types/cashback";
import { CashbackPageContent } from "@/app/components/cashback/CashbackPageContent";
import { LoggedInStandaloneShell } from "@/components/layout/LoggedInStandaloneShell";
import { useT } from "@/lib/i18n/I18nProvider";

function CashbackPageInner() {
  const searchParams = useSearchParams();
  const mode = useFeatureChromeMode();
  const t = useT("cashback");

  const tabParam = searchParams.get("tab");
  const initialTab: CashbackTabId = tabParam === "loss" ? "loss" : "play";

  return (
    <LoggedInStandaloneShell title={t("pageTitle")} breadcrumbLabel={t("pageTitle")} activeCat="home">
      <CashbackPageContent initialTab={initialTab} embedded={mode === "hub"} />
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
