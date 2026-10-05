"use client";

import React from "react";
import Link from "next/link";
import { Zap, Users, Play, Sparkles } from "lucide-react";
import { MOST_ONLINE_GAMES, MostOnlineItem } from "@/data";
import { resolveMostOnlineHref } from "@/lib/gamingRoutes";

interface MostOnlineSectionProps {
  className?: string;
  onSelectGame?: (game: MostOnlineItem) => void;
}

export function MostOnlineSection({
  className = "",
  onSelectGame,
}: MostOnlineSectionProps) {
  return (
    <section className={`w-full ${className}`}>
      {/* 1. Header Bar: Thrill Borderless & Solid Style */}
      <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-3.5 bg-[#161616] rounded-full border-0 mb-3 sm:mb-4 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)]">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#f59e0b] flex items-center justify-center flex-shrink-0 text-white">
            <Zap className="w-4 h-4 sm:w-4.5 sm:h-4.5 fill-white text-white" />
          </div>
          <h2 className="text-sm sm:text-base md:text-lg font-extrabold text-white tracking-wide flex items-center gap-2">
            <span>ออนไลน์มากที่สุดในขณะนี้</span>
          </h2>
        </div>

        {/* Live status badge (Solid pill, no drop shadow) */}
        <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-[#0b0b0b] text-emerald-400 text-[10px] sm:text-xs font-bold border-0">
          <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>สดเรียลไทม์</span>
        </div>
      </div>

      {/* 2. Card Grid: Exactly 6 mock items matching the screenshot layout */}
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3.5">
        {MOST_ONLINE_GAMES.map((item) => {
          const href = resolveMostOnlineHref(item.brand, item.category);
          return (
          <Link
            key={item.id}
            href={href}
            onClick={() => onSelectGame?.(item)}
            className="group relative flex flex-col rounded-3xl overflow-hidden bg-[#161616] border-0 cursor-pointer transition-all duration-300 transform hover:-translate-y-1 hover:bg-[#1e1e1e] shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)] hover:shadow-[0_14px_30px_-4px_rgba(0,0,0,0.65)] select-none no-underline"
          >
            {/* Upper Visual Area (Atmospheric mock artwork with custom branding) */}
            <div
              className={`relative w-full aspect-[16/10] overflow-hidden rounded-t-3xl bg-gradient-to-br ${item.bgGradient} p-2.5 sm:p-3.5 flex flex-col justify-between`}
            >
              {/* Background ambient lighting accents */}
              <div className="pointer-events-none absolute -top-8 -left-8 w-28 h-28 rounded-full bg-white/[0.04] blur-xl" />
              <div className="pointer-events-none absolute -bottom-8 -right-8 w-28 h-28 rounded-full bg-purple-500/10 blur-xl" />

              {/* Top Row: Brand Typography & Solid "HOT" Pill Badge */}
              <div className="relative z-10 flex items-start justify-between gap-1.5">
                {/* Brand Name Typography */}
                <div className="min-w-0 pr-1">
                  <div className="text-xs sm:text-sm md:text-base font-black tracking-tight text-white flex items-center gap-1 drop-shadow-sm">
                    <span>{item.brand}</span>
                  </div>
                  <div className="text-[8px] sm:text-[9.5px] font-bold text-white/60 tracking-wider uppercase truncate">
                    {item.subBrand}
                  </div>
                </div>

                {/* Solid HOT Badge (No drop shadow, strictly solid style) */}
                <div className="flex-shrink-0 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-[#ef4444] text-white text-[9.5px] sm:text-[11px] font-black tracking-wider flex items-center gap-0.5 sm:gap-1 shadow-none">
                  <span className="text-[10px] sm:text-xs">🔥</span>
                  <span>{item.badge}</span>
                </div>
              </div>

              {/* Center Motif Artwork: 3D Aesthetic Emojis & Graphic Badge */}
              <div className="relative z-10 my-auto flex items-center justify-center gap-2 sm:gap-3 py-1">
                <span className="text-2xl sm:text-3xl filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)] group-hover:scale-110 transition-transform duration-300">
                  {item.motifEmojis[0]}
                </span>
                <span className="text-3xl sm:text-4xl filter drop-shadow-[0_8px_14px_rgba(0,0,0,0.8)] group-hover:scale-125 transition-transform duration-300">
                  {item.motifEmojis[1]}
                </span>
                <span className="text-xl sm:text-2xl filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)] group-hover:scale-110 transition-transform duration-300">
                  {item.motifEmojis[2]}
                </span>
              </div>

              {/* Bottom Feature Pill inside the visual banner */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/40 backdrop-blur-sm text-[9px] sm:text-[10px] font-semibold text-zinc-300 border-0">
                  <Sparkles className="w-2.5 h-2.5 text-amber-300" />
                  <span className="truncate max-w-[120px] sm:max-w-[150px]">
                    {item.featureHighlight}
                  </span>
                </span>
              </div>

              {/* Hover Quick Play Overlay */}
              <div className="absolute inset-0 bg-black/55 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
                <button
                  type="button"
                  className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#f9c93c] hover:bg-[#f9c93c] text-[#26262a] text-xs sm:text-sm font-bold flex items-center gap-1.5 border-0 cursor-pointer shadow-none transition-transform group-hover:scale-105 active:scale-95"
                >
                  <Play className="w-3.5 h-3.5 fill-[#26262a]" />
                  <span>เข้าเล่นเลย</span>
                </button>
              </div>
            </div>

            {/* Bottom Row / Footer Strip: Exactly like the example image */}
            <div className="flex items-center justify-between px-2.5 sm:px-3.5 py-2 sm:py-2.5 bg-[#0f0f0f] border-t border-white/[0.04]">
              {/* Left: Online Status */}
              <div className="flex items-center gap-1.5 text-[11px] sm:text-[13px] font-bold text-[#ef4444]">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#ef4444] animate-pulse" />
                <span>ออนไลน์</span>
              </div>

              {/* Right: User Count Pill */}
              <div className="flex items-center gap-1 text-[11px] sm:text-[13px] font-extrabold text-[#ef4444] bg-[#ef4444]/10 px-2 py-0.5 rounded-full">
                <Users className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#ef4444]" />
                <span>{item.players}</span>
              </div>
            </div>
          </Link>
        );
        })}
      </div>
    </section>
  );
}
