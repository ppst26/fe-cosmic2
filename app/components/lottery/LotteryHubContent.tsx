"use client";

import { MemberMarkets } from "./MemberMarkets";
import { isMockMode } from "@/lib/api/mock";
import { useLocale, usePathname } from "@/lib/i18n/navigation";
import { categoryOf, matchesStatus, type Market } from "@/lib/lottery/hubFilters";
import { Select, SelectContent, SelectTrigger, SelectItem, SelectValue } from "@/app/components/ui/select";
import React from "react";
import type {
  LotteryFeaturedItem,
  LotteryGridItem,
  LotteryResultRow,
} from "@/app/types/lottery";
import { useLotteryHub } from "@/app/hooks/api/lottery";
import { lotteryHrefToSlug } from "@/app/data/lotteryIconAssets";
import { gameCardEnterListKey, GameCardStaggerShell } from "@/app/lib/gameCardEnterMotion";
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
  const feature = usePathname() === "/lottery";
  const en = useLocale() === "en";
  const [category, setCategory] = React.useState("all");
  const [status, setStatus] = React.useState("all");
  const categories = [
    ["all", "ทั้งหมด", "All"], ["thai", "หวยไทย", "Thai lottery"],
    ["foreign", "หวยต่างประเทศ", "Foreign lottery"], ["online", "หวยออนไลน์", "Online lottery"],
    ["stocks", "หวยหุ้นต่างประเทศ", "Foreign stocks"],
  ];
  const statuses = [["all","ทั้งหมด","All"],["open","เปิดรับอยู่","Open"],["soon","ใกล้ปิดรับ","Closing soon"],["closed","ปิดรับ","Closed"]];
  const categoryLabel = categories.find(c => c[0] === category)?.[en ? 2 : 1];
  const inCategory = (item: Market) => !feature || category === "all" || categoryOf(item) === category;
  const highlights = (featured ?? hub.data?.featured ?? []).filter(inCategory);
  const markets = (gridItems ?? hub.data?.grid ?? []).filter(inCategory);
  const visible = (item: Market) => !feature || matchesStatus(item, status);
  const resolvedFeatured = highlights.filter(visible);
  const resolvedGridItems = markets.filter(visible);
  const resolvedResults = results ?? hub.data?.latest ?? [];
  /** ยังไม่มีข้อมูล — จองพื้นที่การ์ดไว้ ไม่ให้เนื้อหาด้านล่างกระโดด (CLS) */
  const pending = !hub.data && !featured && !gridItems;

  if (feature && isMockMode() && hub.data && !featured && !gridItems) {
    return <MemberMarkets items={[...hub.data.featured, ...hub.data.grid]} />;
  }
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

      {feature && <>
        <div className="flex flex-wrap items-center gap-3">
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger aria-label={(en ? "Category: " : "หมวดหวย: ") + categoryLabel} className="w-full sm:w-60"><SelectValue/></SelectTrigger>
            <SelectContent aria-label={en ? "Lottery category" : "หมวดหวย"}>
              {categories.map(([id,th,english]) => <SelectItem key={id} value={id}>{en ? english : th}</SelectItem>)}
            </SelectContent>
          </Select>
          <div className="flex max-w-full gap-2 overflow-x-auto">
            {statuses.map(([id,th,english]) => <button key={id} aria-pressed={status === id} onClick={() => setStatus(id)}
              className="shrink-0 rounded-[var(--radius-pill)] bg-[var(--surface-2)] px-3 py-2 text-sm aria-pressed:bg-[var(--surface-selected)] aria-pressed:text-[var(--icon-active)]">
              {en ? english : th} {[...highlights,...markets].filter(item => matchesStatus(item, id)).length}
            </button>)}
          </div>
        </div>
        {hub.error ? <button onClick={hub.refresh}>{en ? "Retry" : "ลองอีกครั้ง"}</button> :
          !pending && !resolvedFeatured.length && !resolvedGridItems.length && <p role="status">{en ? "No matching markets" : "ไม่พบรายการหวย"}</p>}
      </>}

      <section hidden={feature && !pending && !resolvedFeatured.length} className={`lottery-hub__featured${pending ? " min-h-[21rem] sm:min-h-[7.5rem]" : ""}`} aria-label={t("hub.featuredAria")}>
        <div
          key={gameCardEnterListKey(resolvedFeatured.map((item) => item.id))}
          className="lottery-feature-grid grid grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {resolvedFeatured.map((item, index) => (
            <GameCardStaggerShell key={item.id} index={index} className="min-w-0">
              <LotteryHubMarketLink
                href={item.href}
                marketSlug={lotteryHrefToSlug(item.href)}
                variant="feature"
                title={t(item.titleKey)}
                countdownLabel={label(item.countdownLabel)}
                fallbackLabel={item.visual === "thai-gov" ? "TH" : "YK"}
                fallbackTone={item.visual === "thai-gov" ? "th" : "gold"}
              />
            </GameCardStaggerShell>
          ))}
        </div>
      </section>

      <section hidden={feature && !pending && !resolvedGridItems.length} className={`lottery-hub__markets min-w-0${pending ? " min-h-[32rem] md:min-h-[14rem] lg:min-h-[6rem]" : ""}`} aria-label={t("hub.allMarketsAria")}>
        <div
          key={gameCardEnterListKey(resolvedGridItems.map((item) => item.id))}
          className="lottery-type-grid grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3 lg:grid-cols-6"
        >
          {resolvedGridItems.map((item, index) => (
            <GameCardStaggerShell key={item.id} index={index} className="min-w-0">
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
            </GameCardStaggerShell>
          ))}
        </div>
      </section>

      {pending ? null : <LotteryLatestResultsTable results={resolvedResults} />}
    </div>
  );
}
