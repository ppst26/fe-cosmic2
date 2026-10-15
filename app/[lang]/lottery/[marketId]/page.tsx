"use client";

import React from "react";
import { useParams } from "next/navigation";
import { LobbyDesktopPageShell } from "@/app/components/layout/LobbyDesktopPageShell";
import { LotteryMarketRoundsView } from "@/app/components/lottery/LotteryMarketRoundsView";
import { useT } from "@/lib/i18n/I18nProvider";
import { getLotteryCatalogEntry } from "@/app/data/lotteryCatalogMockData";

/**
 * Step 2 — รายการรอบหวยตลาดทั่วไป (/lottery/[marketId])
 */
export default function LotteryMarketRoundsPage() {
  const t = useT("lottery");
  const urlParams = useParams();
  const marketId = (urlParams?.marketId as string) || "";
  const entry = getLotteryCatalogEntry(marketId);

  return (
    <LobbyDesktopPageShell
      activeCategoryId="lottery"
      subHeader={{
        title: entry ? t(entry.titleKey) : t("hub.title"),
        backHref: "/lottery",
      }}
      mainClassName="lottery-scroll-page"
    >
      {entry ? (
        <LotteryMarketRoundsView marketSlug={marketId} />
      ) : (
        <p className="py-10 text-center text-sm text-[var(--text-secondary)]">{t("market.marketNotFound")}</p>
      )}
    </LobbyDesktopPageShell>
  );
}
