"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "@/lib/i18n/navigation";
import { ChevronRight } from "lucide-react";
import { matchesPromoHubMobileCategory } from "@/lib/promotions/promotionFilters";
import type {
  PromoHubHero,
  PromoHubMobileCategoryFilterId,
  PromoHubMobileListItem,
  PromotionsCategoryTab,
} from "@/app/types/promotions";
import { ErrorState, LoadingState } from "@/app/components/ui/StatusState";
import { PromotionsCatalogProvider, usePromotionsCatalog } from "./PromotionsCatalogProvider";
import { promotionDetailHref } from "./promotionDetailHref";
import { useT } from "@/lib/i18n/I18nProvider";

/** เนื้อหาหน้า /promotions — catalog จาก /api/promotions · กดการ์ดเปิด /promotions/[id] */
export function PromotionsHubPageContent() {
  return (
    <PromotionsCatalogProvider>
      <PromotionsHubInner />
    </PromotionsCatalogProvider>
  );
}

function PromotionsHubInner() {
  const t = useT("promotions");
  const { catalog, loading, error, reload } = usePromotionsCatalog();
  const [categoryFilter, setCategoryFilter] = useState<PromoHubMobileCategoryFilterId>("all");

  const mobileList = catalog?.mobileList;
  const items = useMemo(
    () => (mobileList ?? []).filter((item) => matchesPromoHubMobileCategory(item.mobileCategories, categoryFilter)),
    [mobileList, categoryFilter],
  );

  if (loading) return <LoadingState label={t("loading")} />;
  if (!catalog) {
    return (
      <ErrorState
        title={error ?? t("loadError")}
        description={t("loadErrorDesc")}
        primaryAction={{ label: t("retry"), onClick: reload }}
      />
    );
  }

  const categoryLabel = (tab: PromotionsCategoryTab) => {
    switch (tab.id) {
      case "all":
        return t("categories.all");
      case "new-member":
        return t("categories.newMember");
      case "daily":
        return t("categories.daily");
      case "privilege":
        return t("categories.privilege");
      default:
        return tab.label;
    }
  };

  return (
    <div className="mx-auto w-full max-w-[760px] space-y-3.5 sm:space-y-4">
      <HeroBanner hero={catalog.hero} />

      <div
        className="flex gap-1.5 overflow-x-auto p-1 rounded-2xl bg-[#161616] border border-white/[0.04] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="tablist"
        aria-label={t("filterAria")}
      >
        {catalog.mobileCategoryTabs.map((tab) => {
          const selected = categoryFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setCategoryFilter(tab.id)}
              className={`flex-1 shrink-0 whitespace-nowrap py-2.5 sm:py-3 px-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer border-0 active:scale-98 ${
                selected ? "button-dark-purple shadow-none" : "bg-transparent text-zinc-400 hover:text-white"
              }`}
            >
              {categoryLabel(tab)}
            </button>
          );
        })}
      </div>

      {items.length === 0 ? (
        <p className="py-10 text-center text-sm text-zinc-400">{t("empty.category")}</p>
      ) : (
        <ul className="m-0 list-none space-y-3 p-0 pt-1" aria-label={t("hub.promotionsListAria")}>
          {items.map((item) => (
            <li key={item.id}>
              <PromoCard item={item} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function HeroBanner({ hero }: { hero: PromoHubHero }) {
  return (
    <Link
      href={promotionDetailHref(hero.detailId)}
      aria-label={`${hero.title} — ${hero.ctaLabel}`}
      className="relative block w-full rounded-[22px] sm:rounded-[26px] overflow-hidden border border-white/[0.06] bg-[#121212] shadow-[0_8px_30px_rgba(0,0,0,0.6)]"
    >
      <div className="relative w-full aspect-[21/9] sm:aspect-[2.4/1] overflow-hidden">
        <Image
          src="/assets/promo-hero-banner.jpg"
          alt=""
          fill
          priority
          className="object-cover object-center transform hover:scale-102 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-transparent opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-950/40 via-transparent to-purple-950/30 pointer-events-none" />
        <div className="absolute bottom-2.5 left-3.5 right-3.5 sm:bottom-4 sm:left-5 sm:right-5">
          <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-black bg-[#f9c93c] text-[#26262a] shadow-sm">
            {hero.title}
          </span>
          <p className="text-xs sm:text-sm text-zinc-200 font-bold mt-1 drop-shadow-md">{hero.subtitle}</p>
        </div>
      </div>
    </Link>
  );
}

function PromoCard({ item }: { item: PromoHubMobileListItem }) {
  const t = useT("promotions");
  return (
    <Link
      href={promotionDetailHref(item.detailId)}
      aria-label={t("mobile.readTermsAria", { title: item.title })}
      className="group relative rounded-[20px] sm:rounded-[22px] bg-[#161616] hover:bg-[#1b1b1b] overflow-hidden flex flex-col border border-white/[0.04] hover:border-purple-500/30 transition-all cursor-pointer shadow-sm active:scale-99"
    >
      <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#0d0d0d]">
        <Image
          src={item.bannerSrc}
          alt=""
          fill
          sizes="(max-width: 760px) 100vw, 760px"
          className="object-cover object-center"
        />
      </div>
      <div className="flex items-center gap-3 p-3 sm:p-3.5">
        <div className="flex-1 min-w-0">
          <h3 className="text-sm sm:text-base font-extrabold text-white group-hover:text-purple-300 transition-colors truncate">
            {item.title}
          </h3>
          <p className="text-xs sm:text-[13px] text-zinc-400 font-medium mt-1">
            {t("mobile.expires", { date: item.expiresLabel })}
          </p>
        </div>
        <span className="shrink-0 inline-flex items-center gap-1 text-xs sm:text-[13px] font-bold text-purple-300">
          {t("mobile.readTerms")}
          <ChevronRight className="w-4 h-4" />
        </span>
      </div>
    </Link>
  );
}
