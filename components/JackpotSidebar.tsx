"use client";

import React from "react";
import { Target, Megaphone } from "lucide-react";
import Image from "next/image";
import Link from "@/lib/i18n/navigation";
import type { HomeLobbyTournamentItem, PromoItem } from "@/app/types/lobby";

interface JackpotSidebarProps {
  /** กิจกรรม/ทัวร์นาเมนต์จาก lobby API (fetchHomeTournaments) */
  tournaments: HomeLobbyTournamentItem[];
  /** โปรโมชันจาก lobby API (HomeBannersData.promoCarousel) */
  promotions: PromoItem[];
}

export const JackpotSidebar: React.FC<JackpotSidebarProps> = ({ tournaments, promotions }) => {

  return (
    <aside className="w-full space-y-3">
      {/* Widget 2: Featured Activities / Quests */}
      <div className="rounded-2xl border-0 surface p-3 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)]">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Target className="h-4 w-4 text-[var(--purple-300)]" aria-hidden="true" />
            <h3 className="text-sm font-bold tracking-wide text-white">
              กิจกรรมที่น่าสนใจ
            </h3>
          </div>
          <Link
            href="/event"
            className="text-xs font-semibold text-purple-300 hover:text-white underline cursor-pointer no-underline"
          >
            ดูทั้งหมด
          </Link>
        </div>

        {/* Activity Tiles Grid */}
        <div className="grid grid-cols-2 gap-1.5">
          {tournaments.slice(0, 4).map((act) => {
            const tile = (
              <>
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md">
                  <Image
                    src={act.imageSrc}
                    alt=""
                    fill
                    sizes="140px"
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <span className="mt-0.5 w-full truncate text-center text-[9px] font-semibold text-zinc-300 group-hover:text-white">
                  {act.title}
                </span>
              </>
            );
            const tileClass =
              "group flex flex-col items-center justify-center rounded-lg border-0 bg-[#070c13] p-1 transition-all hover:bg-[#18212c] no-underline";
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

      {/* Widget 3: Featured Promotions List */}
      <div className="rounded-2xl border-0 surface p-3 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)]">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Megaphone className="h-4 w-4 text-[var(--purple-300)]" aria-hidden="true" />
            <h3 className="text-sm font-bold tracking-wide text-white">
              โปรโมชั่นที่น่าสนใจ
            </h3>
          </div>
          <Link
            href="/promotions"
            className="text-xs font-semibold text-purple-300 hover:text-white underline cursor-pointer no-underline"
          >
            ดูทั้งหมด
          </Link>
        </div>

        <div className="space-y-1.5">
          {promotions.slice(0, 4).map((promo) => (
            <Link
              key={promo.id}
              href={promo.href}
              className="group flex items-center gap-2 rounded-xl border-0 bg-[#070c13] p-2 transition-all hover:bg-[#18212c] no-underline"
            >
              {promo.bannerSrc ? (
                <div className="relative h-10 w-16 shrink-0 overflow-hidden rounded-lg bg-[#121a24]">
                  <Image src={promo.bannerSrc} alt="" fill sizes="64px" className="object-cover" />
                </div>
              ) : null}

              <div className="min-w-0 flex-1 pr-1">
                <h4 className="truncate text-xs font-bold text-white transition-colors group-hover:text-purple-300 sm:text-sm">
                  {promo.title}
                </h4>
                <p className="truncate text-[10px] text-zinc-400">{promo.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
};
