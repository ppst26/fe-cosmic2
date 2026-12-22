"use client";

import { useLocale } from "@/lib/i18n/navigation";
import React, { Suspense } from "react";
import { LoggedInStandaloneShell } from "@/components/layout/LoggedInStandaloneShell";
import { GameSearchView } from "@/components/search/GameSearchView";

export default function SearchPage() {
  const title = useLocale() === "en" ? "Game search" : "ค้นหาเกม";
  return (
    <LoggedInStandaloneShell title={title} breadcrumbLabel={title} activeCat="home">
      <Suspense fallback={null}>
        <GameSearchView />
      </Suspense>
    </LoggedInStandaloneShell>
  );
}
