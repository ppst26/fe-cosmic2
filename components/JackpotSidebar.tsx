"use client";

import React from "react";
import "@/app/styles/lobby-side-panel.css";
import { Target, Megaphone, ChevronRight } from "lucide-react";
import Image from "next/image";
import { HubNavLink } from "@/app/components/hub/HubNavLink";
import Link from "@/lib/i18n/navigation";
import type { HomeLobbyTournamentItem } from "@/app/types/lobby";
import { usePromotionsCatalogResource } from "@/app/hooks/api/promotions";
import { useT } from "@/lib/i18n/I18nProvider";

interface JackpotSidebarProps {
  /** กิจกรรมจาก lobby API (fetchHomeTournaments ← fetchActivities · ชุดเดียวกับหน้า /event) */
  tournaments: HomeLobbyTournamentItem[];
}

/** หัวแผง — ไอคอนวงกลมทอง + ปุ่ม "ดูทั้งหมด" */
function PanelHead({ icon, title, href }: { icon: React.ReactNode; title: string; href: string }) {
  const t = useT("home");
  return (
    <div className="lobby-side-panel__head">
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="lobby-side-panel__icon" aria-hidden="true">
          {icon}
        </span>
        <h3 className="truncate text-[15px] font-bold tracking-wide text-white">{title}</h3>
      </div>
      <HubNavLink href={href} className="lobby-side-panel__more no-underline">
        {t("sidePanel.viewAll")}
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
      </HubNavLink>
    </div>
  );
}

/** กิจกรรม — ใบแรกเป็นภาพใหญ่ 16:9 · ที่เหลือเป็น thumbnail แถวเดียว (ใช้แถบบนหน้าแรกและ JackpotSidebar) */
export function LobbyActivitiesWidget({
  tournaments,
  className = "",
}: {
  tournaments: HomeLobbyTournamentItem[];
  className?: string;
}) {
  const t = useT("home");
  if (!tournaments.length) return null;

  const wrap = (act: HomeLobbyTournamentItem, children: React.ReactNode, cls: string) =>
    act.href ? (
      <Link key={act.id} href={act.href} className={cls}>
        {children}
      </Link>
    ) : (
      <div key={act.id} className={cls}>
        {children}
      </div>
    );

  return (
    <div className={`lobby-side-panel surface rounded-[var(--radius-panel)] border-0 p-3 ${className}`}>
      <PanelHead icon={<Target className="h-4 w-4" />} title={t("sidePanel.activitiesTitle")} href="/event" />

      <div className="activity-carousel" role="region" aria-label={t("sidePanel.activitiesTitle")} tabIndex={0}>
        {tournaments.map(act => wrap(act,
          <>
            <div className="relative aspect-square overflow-hidden rounded-[var(--radius-card)]">
              <Image src={act.imageSrc} alt="" fill sizes="(min-width:1280px) 150px, 44vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"/>
            </div>
            <span className="mt-2 block truncate text-center text-xs font-semibold text-[var(--text-primary)]">{act.title}</span>
          </>,
          "group block min-w-0 snap-start no-underline",
        ))}
      </div>

    </div>
  );
}

/**
 * โปรโมชั่น — ใบแรกเป็นการ์ดฮีโร่ (แบนเนอร์ใหญ่ + HOT + ปุ่มรับโปร) · ที่เหลือเป็นแถวกะทัดรัด
 * ข้อมูลจาก catalog โปรโมชัน (GET /api/promotions · ชุดเดียวกับหน้า /promotions)
 * ไม่ hardcode: โหลดไม่สำเร็จ/ไม่มีรายการ → ซ่อนแผง
 */
export function LobbyPromotionsWidget({ className = "" }: { className?: string }) {
  const t = useT("home");
  const catalog = usePromotionsCatalogResource();
  const items = (catalog.data?.mobileList ?? []).slice(0, 4);
  if (items.length === 0) return null;
  const [hero, ...rest] = items;

  return (
    <div className={`lobby-side-panel surface rounded-[var(--radius-panel)] border-0 p-3 ${className}`}>
      <PanelHead icon={<Megaphone className="h-4 w-4" />} title={t("sidePanel.promotionsTitle")} href="/promotions" />

      <Link
        href={`/promotions/${hero.detailId}`}
        className="lobby-side-panel__hero group relative block overflow-hidden no-underline"
      >
        <div className="relative aspect-[16/9] w-full rounded-[var(--radius-card)] bg-[var(--bg-surface)]">
          {hero.bannerSrc ? (
            <Image
              src={hero.bannerSrc}
              alt=""
              fill
              sizes="(min-width: 1280px) 360px, 300px"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
            />
          ) : null}
          <span className="absolute left-2 top-2 z-10 rounded-md bg-[#ef1519] px-2 py-0.5 text-[10px] font-black tracking-wider text-white shadow">
            {t("sidePanel.hot")}
          </span>
          <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-2 bg-gradient-to-t from-black/85 via-black/55 to-transparent px-3 pb-2.5 pt-8">
            <div className="min-w-0">
              <h4 className="truncate text-[14px] font-bold text-white">{hero.title}</h4>
              <p className="truncate text-[11px] text-zinc-300">{hero.subtitle ?? hero.expiresLabel}</p>
            </div>
            <span className="lobby-side-panel__cta shrink-0">{t("sidePanel.claim")}</span>
          </div>
        </div>
      </Link>

      {rest.length > 0 && (
        <div className="mt-2.5 space-y-2">
          {rest.map((promo) => (
            <Link
              key={promo.id}
              href={`/promotions/${promo.detailId}`}
              className="lobby-side-panel__row group flex items-center gap-3 p-2 no-underline"
            >
              {promo.bannerSrc ? (
                <div className="relative h-[3.5rem] w-24 rounded-[var(--radius-card)] shrink-0 overflow-hidden bg-[var(--bg-surface)]">
                  <Image src={promo.bannerSrc} alt="" fill sizes="96px" className="object-cover" />
                </div>
              ) : null}
              <div className="min-w-0 flex-1">
                <h4 className="truncate text-[13px] font-bold text-white">{promo.title}</h4>
                <p className="mt-0.5 truncate text-[11px] text-zinc-400">{promo.subtitle ?? promo.expiresLabel}</p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-zinc-500 transition-colors group-hover:text-white" aria-hidden="true" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export const JackpotSidebar: React.FC<JackpotSidebarProps> = ({ tournaments }) => {
  return (
    <aside className="w-full space-y-3">
      <LobbyActivitiesWidget tournaments={tournaments} />
      <LobbyPromotionsWidget />
    </aside>
  );
};
