"use client";

import React from "react";
import { LobbyDesktopPageShell } from "@/app/components/layout/LobbyDesktopPageShell";
import { LotteryMarketRoundsView } from "@/app/components/lottery/LotteryMarketRoundsView";
import { useT } from "@/lib/i18n/I18nProvider";

/**
 * Step 2 — รายการรอบหวยยี่กี 30 นาที (/lottery/yiki-30)
 */
export default function Yiki30RoundListPage() {
  const t = useT("lottery");
  return (
    <LobbyDesktopPageShell
      activeCategoryId="lottery"
      subHeader={{ title: t("markets.yiki30"), backHref: "/lottery" }}
      mainClassName="lottery-scroll-page"
    >
      <LotteryMarketRoundsView marketSlug="yiki-30" />
    </LobbyDesktopPageShell>
  );
}
