"use client";

import { useAuth } from "@/app/components/auth/AuthProvider";
import { isMockMode } from "@/lib/api/mock";
import React, { useMemo, useState } from "react";
import Image from "next/image";
import { useUrlSearchParams } from "@/app/hooks/useUrlSearchParams";
import Link, { useLocale, usePathname } from "@/lib/i18n/navigation";
import { useAuthUI } from "@/context/AuthUIContext";
import { ChevronRight, Inbox } from "lucide-react";
import type { PromoHubHero, PromoHubMobileListItem } from "@/app/types/promotions";
import { ErrorState, LoadingState } from "@/app/components/ui/StatusState";
import { PromotionsCatalogProvider, usePromotionsCatalog } from "./PromotionsCatalogProvider";
import { promotionDetailHref } from "./promotionDetailHref";
import { MyPromotionsPanel } from "./MyPromotionsPanel";
import { useT } from "@/lib/i18n/I18nProvider";

type PromoHubRootTab = "all" | "mine";

/** เนื้อหาหน้า /promotions — แท็บทั้งหมด / ของฉัน + รายการโปร */
export function PromotionsHubPageContent() {
  const tab = useUrlSearchParams().get("tab") === "mine" ? "mine" : "all";
  return (
    <PromotionsCatalogProvider>
      <PromotionsHubInner key={tab} initialTab={tab} />
    </PromotionsCatalogProvider>
  );
}

function PromotionsHubInner({ initialTab }: { initialTab: PromoHubRootTab }) {
  const t = useT("promotions");
  const { catalog, loading, error, reload } = usePromotionsCatalog();
  const feature = usePathname() !== "/";
  const en = useLocale() === "en";
  const [rootTab, setRootTab] = useState<PromoHubRootTab>(initialTab);

  const { isAuthenticated, isLoading } = useAuth();
  const { openLogin, openRegister } = useAuthUI();
  // The reference member has no eligible offers. Keep the guest and API catalogues intact.
  const mobileList = feature && isAuthenticated && isMockMode() ? undefined : catalog?.mobileList;
  const items = useMemo(() => mobileList ?? [], [mobileList]);

  if (loading || (feature && isLoading)) return <LoadingState label={t("loading")} />;
  if (feature && !isAuthenticated) {
    return <section className="surface flex min-h-[200px] flex-col items-center justify-center gap-4 rounded-[var(--radius-panel)] p-5 text-center">
      <h2 className="font-bold">{en ? "Log in to view promotions" : "เข้าสู่ระบบเพื่อดูโปรโมชั่น"}</h2>
      <div className="flex gap-3">
        <button className="rounded-full bg-[var(--bg-surface-2)] px-5 py-2" onClick={openLogin}>{en ? "Log In" : "เข้าสู่ระบบ"}</button>
        <button className="rounded-full bg-[var(--surface-selected)] px-5 py-2" onClick={openRegister}>{en ? "Register" : "สมัครสมาชิก"}</button>
      </div>
    </section>;
  }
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
      {(!feature || items.length > 0 || rootTab === "mine") && <div className="space-y-3 sm:space-y-3.5 lg:flex lg:justify-center lg:space-y-0">
        <div className="promo-hub-tabs lg:w-[420px]" role="tablist" aria-label={t("hub.tabsAria")}>
          <button
            type="button"
            role="tab"
            aria-selected={rootTab === "all"}
            onClick={() => setRootTab("all")}
            className={`promo-hub-tabs__btn ${
              rootTab === "all" ? "promo-hub-tabs__btn--active" : "promo-hub-tabs__btn--inactive"
            }`}
          >
            {t("hub.tabAll")}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={rootTab === "mine"}
            onClick={() => setRootTab("mine")}
            className={`promo-hub-tabs__btn ${
              rootTab === "mine" ? "promo-hub-tabs__btn--active" : "promo-hub-tabs__btn--inactive"
            }`}
          >
            {t("hub.tabMine")}
          </button>
        </div>
      </div>}

      {rootTab === "mine" ? (
        <MyPromotionsPanel />
      ) : feature && items.length === 0 ? (
        <section className="surface flex min-h-[200px] flex-col items-center justify-center gap-2 rounded-[var(--radius-panel)] p-5 text-center">
      <Inbox aria-hidden className="size-8 text-[var(--text-secondary)]" />
      <h2 className="font-bold">{en ? "No promotions available" : "ยังไม่มีโปรโมชั่นที่รับได้"}</h2>
      <p className="text-sm text-[var(--text-secondary)]">{en ? "Check back later" : "กลับมาดูใหม่ภายหลัง"}</p>
    </section>
      ) : (
        <>
          <HeroBanner hero={catalog.hero} />

          {items.length === 0 ? (
            <p className="py-10 text-center text-sm text-zinc-400">{t("empty.category")}</p>
          ) : (
            <>
              <ul className="m-stagger m-0 list-none space-y-2.5 p-0 lg:hidden" aria-label={t("hub.promotionsListAria")}>
                {items.map((item) => (
                  <li key={item.id}>
                    <PromoHubRowCard item={item} />
                  </li>
                ))}
              </ul>
              <ul
                className="m-stagger m-0 hidden list-none grid-cols-3 gap-4 p-0 lg:grid xl:grid-cols-4"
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
          src="/assets/promo-hero-banner.webp"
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
      className="group flex h-full flex-col overflow-hidden rounded-md dialog-surface no-underline transition duration-300 hover:-translate-y-1"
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
