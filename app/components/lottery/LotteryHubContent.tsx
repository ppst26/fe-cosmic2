"use client";

import React from "react";
import type {
  LotteryFeaturedItem,
  LotteryGridItem,
  LotteryResultRow,
} from "@/app/types/lottery";
import { useLotteryHub } from "@/app/hooks/api/lottery";
import { lotteryHrefToSlug } from "@/app/data/lotteryIconAssets";
import { LotteryHubMarketLink } from "./LotteryHubMarketLink";
import { LotteryLatestResultsTable } from "./LotteryLatestResultsTable";
import { LotterySlipsEntryButton } from "./LotterySlipsEntryButton";
import { useLotteryI18n } from "./useLotteryI18n";

interface LotteryHubContentProps {
  /** ซ่อนหัวข้อเมื่อหน้ามี SlotProvidersHeader แล้ว */
  showPageHeading?: boolean;
  featured?: LotteryFeaturedItem[];
  gridItems?: LotteryGridItem[];
  results?: LotteryResultRow[];
}

/**
 * หน้าแรกแทงหวย — feature cards · กริดประเภท · ผลหวยล่าสุด
 * ใช้ใน app/lottery/page.tsx และ LobbyCategoryProviders (หมวดหวยบนโฮม)
 */
export function LotteryHubContent({
  showPageHeading = true,
  featured,
  gridItems,
  results,
}: LotteryHubContentProps) {
  const { t, label } = useLotteryI18n();
  const hub = useLotteryHub();
  const resolvedFeatured = featured ?? hub.data?.featured ?? [];
  const resolvedGridItems = gridItems ?? hub.data?.grid ?? [];
  const resolvedResults = results ?? hub.data?.latest ?? [];

  return (
    <div className="lottery-hub flex min-w-0 flex-col gap-6 sm:gap-8">
      {showPageHeading ? (
        <header className="lottery-hub__head flex min-w-0 items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-lg font-medium tracking-tight text-[var(--text-primary)] sm:text-xl">
              {t("hub.title")}
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {t("hub.subtitle")}
            </p>
          </div>
          <LotterySlipsEntryButton className="mt-0.5" />
        </header>
      ) : null}

      <section className="lottery-hub__featured" aria-label={t("hub.featuredAria")}>
        <div
          className="lottery-feature-grid grid grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {resolvedFeatured.map((item) => (
            <div key={item.id} className="min-w-0">
              <LotteryHubMarketLink
                href={item.href}
                marketSlug={lotteryHrefToSlug(item.href)}
                variant="feature"
                title={t(item.titleKey)}
                countdownLabel={label(item.countdownLabel)}
                fallbackLabel={item.visual === "thai-gov" ? "TH" : "YK"}
                fallbackTone={item.visual === "thai-gov" ? "th" : "gold"}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="lottery-hub__markets min-w-0" aria-label={t("hub.allMarketsAria")}>
        <div
          className="lottery-type-grid grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3 lg:grid-cols-6"
        >
          {resolvedGridItems.map((item) => (
            <div key={item.id} className="min-w-0">
              <LotteryHubMarketLink
                href={item.href}
                marketSlug={lotteryHrefToSlug(item.href)}
                variant="type"
                title={t(item.titleKey)}
                countdownLabel={item.countdownLabel}
                isClosed={item.status === "closed"}
                fallbackLabel={item.flagLabel}
                fallbackTone={item.flagTone}
              />
            </div>
          ))}
        </div>
      </section>

      <LotteryLatestResultsTable results={resolvedResults} />
    </div>
  );
}
