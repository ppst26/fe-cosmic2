"use client";

import React from "react";
import Image from "next/image";
import Link from "@/lib/i18n/navigation";
import { Zap, Users, Play, Flame } from "lucide-react";
import { useT } from "@/lib/i18n/I18nProvider";
import { useFluctuatingOnlineCount } from "@/app/hooks/useFluctuatingOnlineCount";
import type { MostOnlineLobbyItem } from "@/app/types/lobby";

interface MostOnlineSectionProps {
  /** รายการจาก lobby API (fetchHomeMostOnline) */
  items: MostOnlineLobbyItem[];
  className?: string;
}

/** ตัวเลขออนไลน์ขยับช้า ๆ ต่อการ์ด — ใช้ hook เดียวกับ glass */
function MostOnlineCount({ item }: { item: MostOnlineLobbyItem }) {
  const count = useFluctuatingOnlineCount({ id: item.id, onlineCount: item.onlineCount });
  return <span>{count.toLocaleString("en-US")}</span>;
}

export function MostOnlineSection({ items, className = "" }: MostOnlineSectionProps) {
  const t = useT("home");
  if (items.length === 0) return null;

  return (
    <section className={`w-full ${className}`}>
      {/* 1. Header Bar: Thrill Borderless & Solid Style */}
      <div className="mb-2 sm:mb-3 flex items-center justify-between gap-2 rounded-xl border-0 bg-[#121a24] px-2.5 py-1.5 sm:px-4 sm:py-2.5 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)]">
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2.5">
          <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#f59e0b] flex items-center justify-center flex-shrink-0 text-white">
            <Zap className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 fill-white text-white" />
          </div>
          <h2 className="min-w-0 text-[13px] sm:text-base md:text-lg font-extrabold text-white tracking-wide flex items-center gap-2">
            <span className="truncate">{t("mostOnline.title")}</span>
          </h2>
        </div>

        {/* Live status badge (Solid pill, no drop shadow) */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-[#070c13] text-emerald-400 text-[10px] sm:text-xs font-bold border-0">
          <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>สดเรียลไทม์</span>
        </div>
      </div>

      {/* 2. Card Grid */}
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-1.5 sm:gap-3.5">
        {items.map((item) => {
          return (
          <Link
            key={item.id}
            href={item.href}
            aria-label={`${item.brandName} — ${item.tagline}`}
            className="game-media-thumb group relative flex flex-col bg-[#121a24] border-0 cursor-pointer transition-all duration-300 transform hover:-translate-y-1 hover:bg-[#18212c] shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)] hover:shadow-[0_14px_30px_-4px_rgba(0,0,0,0.65)] select-none no-underline"
          >
            {/* Upper Visual — thumbnail ค่ายสล็อต/คาสิโน */}
            <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#0b121b] p-1.5 sm:p-3.5 flex flex-col justify-between">
              <Image
                src={item.coverSrc}
                alt=""
                fill
                sizes="(max-width: 767px) 50vw, 33vw"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/55"
                aria-hidden="true"
              />

              {/* Top Row: Brand Typography & Solid "HOT" Pill Badge */}
              <div className="relative z-10 flex items-start justify-between gap-1.5">
                {/* Brand Name Typography */}
                <div className="min-w-0 pr-1">
                  <div className="text-xs sm:text-sm md:text-base font-black tracking-tight text-white flex items-center gap-1 drop-shadow-sm">
                    <span>{item.brandName}</span>
                  </div>
                  <div className="text-[8px] sm:text-[9.5px] font-bold text-white/60 tracking-wider uppercase truncate">
                    {item.tagline}
                  </div>
                </div>
                {item.showHot ? (
                  <div className="flex-shrink-0 px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-[#ef4444] text-white text-[9px] sm:text-[11px] font-black tracking-wider flex items-center gap-0.5 sm:gap-1 shadow-none">
                    <Flame className="h-2.5 w-2.5 sm:h-3 sm:w-3" aria-hidden="true" />
                    <span>HOT</span>
                  </div>
                ) : null}
              </div>

              <div className="relative z-10 flex-1" aria-hidden="true" />

              {/* Hover Quick Play Overlay */}
              <div className="absolute inset-0 bg-black/55 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-lg border-0 bg-[#18212c] pl-0.5 text-zinc-300 shadow-none transition-transform group-hover:scale-105"
                  aria-hidden="true"
                >
                  <Play className="w-3.5 h-3.5 fill-[#0d141d]" />
                </span>
              </div>
            </div>

            {/* Bottom Row / Footer Strip: Exactly like the example image */}
            <div className="flex items-center justify-between gap-1 px-2 sm:px-3.5 py-1.5 sm:py-2.5 bg-[#0b121b] border-t border-white/[0.04]">
              {/* Left: Online Status */}
              <div className="flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-[13px] font-bold text-[#ef4444]">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#ef4444] animate-pulse" />
                <span>ออนไลน์</span>
              </div>

              {/* Right: User Count Pill */}
              <div className="flex items-center gap-1 text-[10px] sm:text-[13px] font-extrabold text-[#ef4444] bg-[#ef4444]/10 px-1.5 sm:px-2 py-0.5 rounded-full">
                <Users className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#ef4444]" />
                <MostOnlineCount item={item} />
              </div>
            </div>
          </Link>
        );
        })}
      </div>
    </section>
  );
}
