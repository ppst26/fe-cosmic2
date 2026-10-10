"use client";

import React, { Suspense } from "react";
import { LoggedInStandaloneShell } from "@/components/layout/LoggedInStandaloneShell";
import { GameSearchView } from "@/components/search/GameSearchView";

export default function SearchPage() {
  return (
    <LoggedInStandaloneShell title="ค้นหาเกม" breadcrumbLabel="ค้นหาเกม" activeCat="home">
      <Suspense fallback={null}>
        <GameSearchView />
      </Suspense>
    </LoggedInStandaloneShell>
  );
}
