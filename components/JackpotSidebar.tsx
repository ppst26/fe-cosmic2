"use client";

import React from "react";
import "@/app/styles/lobby-side-panel.css";
import { Target, Megaphone } from "lucide-react";
import Image from "next/image";
import Link from "@/lib/i18n/navigation";
import type { HomeLobbyTournamentItem } from "@/app/types/lobby";
import { usePromotionsCatalogResource } from "@/app/hooks/api/promotions";
import { useT } from "@/lib/i18n/I18nProvider";

interface JackpotSidebarProps {
  /** กิจกรรมจาก lobby API (fetchHomeTournaments ← fetchActivities · ชุดเดียวกับหน้า /event) */
  tournaments: HomeLobbyTournamentItem[];
}

/** กริดกิจกรรมทัวร์นาเมนต์ — ใช้แถบบนหน้าแรกและ JackpotSidebar */
export function LobbyActivitiesWidget({
  tournaments,
  className = "",
}: {
  tournaments: HomeLobbyTournamentItem[];
  className?: string;
}) {
  const t = useT("home");
  return (
    <div
      className={`lobby-side-panel !rounded-none border-0 surface p-3 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)] ${className}`}
    >
        <div className="card-head -mx-3 -mt-3 mb-3 flex items-center justify-between px-3 py-2.5 !rounded-none">
          <div className="flex items-center gap-2">
            <Target className="h-4 w-4 text-zinc-400" aria-hidden="true" />
            <h3 className="text-sm font-bold tracking-wide text-white">
              {t("sidePanel.activitiesTitle")}
            </h3>
          </div>
          <Link
            href="/event"
            className="text-xs font-semibold text-zinc-400 hover:text-zinc-200 underline cursor-pointer no-underline"
          >
            {t("sidePanel.viewAll")}
          </Link>
        </div>

        {/* Activity Tiles Grid */}
        <div className="grid grid-cols-2 gap-1.5">
          {tournaments.slice(0, 4).map((act) => {
            const tile = (
              <>
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-none">
                  <Image
                    src={act.imageSrc}
                    alt=""
                    fill
                    sizes="140px"
                    className="rounded-none object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <span className="mt-0.5 w-full truncate text-center text-[9px] font-semibold text-zinc-300 group-hover:text-white">
                  {act.title}
                </span>
              </>
            );
            const tileClass =
              "group flex flex-col items-center justify-center rounded-none border-0 bg-[var(--bg-app)] p-1 transition-all hover:bg-[var(--bg-surface-2)] no-underline";
            return act.href ? (
              <Link key={act.id} href={act.href} className={tileClass}>
                {tile}
              </Link>
            ) : (
              <div key={act.id} className={tileClass}>
                {tile}
              </div>
            );
          })}
        </div>
    </div>
  );
}

/**
 * รายการโปรโมชั่นแนวตั้ง — ข้อมูลจาก catalog โปรโมชัน (GET /api/promotions · ชุดเดียวกับหน้า /promotions)
 * ไม่ hardcode: โหลดไม่สำเร็จ/ไม่มีรายการ → ซ่อนแผง
 */
export function LobbyPromotionsWidget({ className = "" }: { className?: string }) {
  const t = useT("home");
  const catalog = usePromotionsCatalogResource();
  const items = (catalog.data?.mobileList ?? []).slice(0, 4);
  if (items.length === 0) return null;

  return (
    <div
      className={`lobby-side-panel !rounded-none border-0 surface p-3 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)] ${className}`}
    >
        <div className="card-head -mx-3 -mt-3 mb-3 flex items-center justify-between px-3 py-2.5 !rounded-none">
          <div className="flex items-center gap-2">
            <Megaphone className="h-4 w-4 text-zinc-400" aria-hidden="true" />
            <h3 className="text-sm font-bold tracking-wide text-white">
              {t("sidePanel.promotionsTitle")}
            </h3>
          </div>
          <Link
            href="/promotions"
            className="text-xs font-semibold text-zinc-400 hover:text-zinc-200 underline cursor-pointer no-underline"
          >
            {t("sidePanel.viewAll")}
          </Link>
        </div>

        <div className="space-y-1.5">
          {items.map((promo) => (
            <Link
              key={promo.id}
              href={`/promotions/${promo.detailId}`}
              className="group flex items-center gap-2 rounded-none border-0 bg-[var(--bg-app)] p-2 transition-all hover:bg-[var(--bg-surface-2)] no-underline"
            >
              {promo.bannerSrc ? (
                <div className="relative h-10 w-16 shrink-0 overflow-hidden rounded-none bg-[var(--bg-surface)]">
                  <Image src={promo.bannerSrc} alt="" fill sizes="64px" className="rounded-none object-cover" />
                </div>
              ) : null}

              <div className="min-w-0 flex-1 pr-1">
                <h4 className="truncate text-xs font-bold text-white transition-colors group-hover:text-zinc-300 sm:text-sm">
                  {promo.title}
                </h4>
                <p className="truncate text-[10px] text-zinc-400">{promo.subtitle ?? promo.expiresLabel}</p>
              </div>
            </Link>
          ))}
        </div>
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
