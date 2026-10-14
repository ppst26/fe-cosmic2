"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "@/lib/i18n/navigation";
import { BellOff, ChevronRight } from "lucide-react";
import type { PromoHubHero, PromoHubMobileListItem } from "@/app/types/promotions";
import { ErrorState, LoadingState } from "@/app/components/ui/StatusState";
import { PromotionsCatalogProvider, usePromotionsCatalog } from "./PromotionsCatalogProvider";
import { promotionDetailHref } from "./promotionDetailHref";
import { useT } from "@/lib/i18n/I18nProvider";

type PromoHubPrimaryTab = "promotions" | "special";

/** โปรทั่วไป vs โปรพิเศษ (มีหมวด privilege) */
function matchesPromoHubPrimaryTab(
  item: PromoHubMobileListItem,
  tab: PromoHubPrimaryTab,
): boolean {
  const isPrivilege = item.mobileCategories.includes("privilege");
  if (tab === "special") return isPrivilege;
  return item.mobileCategories.some((c) => c === "daily" || c === "new-member") || !isPrivilege;
}

/** เนื้อหาหน้า /promotions — layout ตาม hub มือถือ (แท็บคู่ · การ์ดแนวนอน) */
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
  const [primaryTab, setPrimaryTab] = useState<PromoHubPrimaryTab>("promotions");
  const [promoOptOut, setPromoOptOut] = useState(true);

  const mobileList = catalog?.mobileList;
  const items = useMemo(
    () => (mobileList ?? []).filter((item) => matchesPromoHubPrimaryTab(item, primaryTab)),
    [mobileList, primaryTab],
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

  return (
    <div className="promo-hub mx-auto w-full max-w-[760px] space-y-3 sm:space-y-3.5 lg:max-w-none">
      <HeroBanner hero={catalog.hero} />

      <div className="space-y-3 sm:space-y-3.5 lg:flex lg:justify-center lg:space-y-0">
      <div className="promo-hub-tabs lg:w-[420px]" role="tablist" aria-label={t("hub.tabsAria")}>
        <button
          type="button"
          role="tab"
          aria-selected={primaryTab === "promotions"}
          onClick={() => setPrimaryTab("promotions")}
          className={`promo-hub-tabs__btn ${
            primaryTab === "promotions" ? "promo-hub-tabs__btn--active" : "promo-hub-tabs__btn--inactive"
          }`}
        >
          {t("hub.tabPromotions")}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={primaryTab === "special"}
          onClick={() => setPrimaryTab("special")}
          className={`promo-hub-tabs__btn ${
            primaryTab === "special" ? "promo-hub-tabs__btn--active" : "promo-hub-tabs__btn--inactive"
          }`}
        >
          {t("hub.tabSpecial")}
        </button>
      </div>

      <div className="promo-hub-optout lg:hidden!">
        <span className="promo-hub-optout__label">
          <BellOff className="promo-hub-optout__icon h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="truncate">
            {promoOptOut ? t("hub.optOutOn") : t("hub.optOutOff")}
          </span>
        </span>
        <button
          type="button"
          className="promo-hub-optout__change"
          onClick={() => setPromoOptOut((v) => !v)}
        >
          {t("hub.optOutChange")}
        </button>
      </div>

      </div>

      {items.length === 0 ? (
        <p className="py-10 text-center text-sm text-zinc-400">{t("empty.category")}</p>
      ) : (
        <>
          <ul className="m-0 list-none space-y-2.5 p-0 lg:hidden" aria-label={t("hub.promotionsListAria")}>
            {items.map((item) => (
              <li key={item.id}>
                <PromoHubRowCard item={item} />
              </li>
            ))}
          </ul>
          <ul
            className="m-0 hidden list-none grid-cols-3 gap-4 p-0 lg:grid xl:grid-cols-4"
            aria-label={t("hub.promotionsListAria")}
          >
            {items.map((item) => (
              <li key={item.id} className="min-w-0">
                <PromoHubGridCard item={item} />
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

function HeroBanner({ hero }: { hero: PromoHubHero }) {
  return (
    <Link
      href={promotionDetailHref(hero.detailId)}
      aria-label={`${hero.title} — ${hero.ctaLabel}`}
      className="promo-hub-hero"
    >
      <div className="promo-hub-hero__media">
        <Image
          src="/assets/promo-hero-banner.jpg"
          alt=""
          fill
          priority
          className="object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color-mix(in_srgb,var(--bg-nav)_75%,transparent)] via-transparent to-transparent"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}

/** การ์ดโปสเตอร์สำหรับ desktop — รูปบน ข้อความล่าง */
function PromoHubGridCard({ item }: { item: PromoHubMobileListItem }) {
  const t = useT("promotions");
  return (
    <Link
      href={promotionDetailHref(item.detailId)}
      aria-label={t("mobile.readTermsAria", { title: item.title })}
      className="group flex h-full flex-col overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] no-underline shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)] transition duration-300 hover:-translate-y-1"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-nav)]">
        <Image
          src={item.bannerSrc}
          alt=""
          fill
          sizes="(max-width: 1280px) 33vw, 25vw"
          className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3.5">
        <h3 className="line-clamp-2 text-[15px] font-extrabold leading-snug text-[var(--text-primary)]">{item.title}</h3>
        <p className="line-clamp-2 text-xs text-[var(--text-secondary)]">{item.subtitle ?? item.title}</p>
        <span className="mt-auto inline-flex items-center gap-1 pt-2 text-xs font-bold text-[var(--icon-accent)]">
          {t("detail.heading")}
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

function PromoHubRowCard({ item }: { item: PromoHubMobileListItem }) {
  const t = useT("promotions");
  const subtitle = item.subtitle ?? item.title;

  return (
    <Link
      href={promotionDetailHref(item.detailId)}
      aria-label={t("mobile.readTermsAria", { title: item.title })}
      className="promo-hub-card group"
    >
      <div className="promo-hub-card__thumb">
        <Image
          src={item.bannerSrc}
          alt=""
          fill
          sizes="80px"
          className="object-cover object-center"
        />
      </div>
      <div className="promo-hub-card__body">
        <h3 className="promo-hub-card__title line-clamp-2">{item.title}</h3>
        <p className="promo-hub-card__subtitle line-clamp-2">{subtitle}</p>
      </div>
      <span className="promo-hub-card__chevron" aria-hidden="true">
        <ChevronRight className="h-4 w-4" strokeWidth={2.25} />
      </span>
    </Link>
  );
}
