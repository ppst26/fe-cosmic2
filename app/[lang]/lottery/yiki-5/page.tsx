"use client";

import React from "react";
import { LobbyDesktopPageShell } from "@/app/components/layout/LobbyDesktopPageShell";
import { LotteryMarketRoundsView } from "@/app/components/lottery/LotteryMarketRoundsView";
import { useT } from "@/lib/i18n/I18nProvider";

/** Step 2 — รายการรอบหวยยี่กี 5 นาที */
export default function Yiki5RoundListPage() {
  const t = useT("lottery");
  return (
    <LobbyDesktopPageShell
      activeCategoryId="lottery"
      subHeader={{ title: t("markets.yiki5"), backHref: "/lottery" }}
      mainClassName="lottery-scroll-page"
    >
      <LotteryMarketRoundsView marketSlug="yiki-5" />
    </LobbyDesktopPageShell>
  );
}
