"use client";

import React, { useState, useEffect } from "react";
import Link from "@/lib/i18n/navigation";
import { PROMOTIONS, SIDEBAR_ACTIVITIES as ACTIVITIES } from "@/data";

export const JackpotSidebar: React.FC = () => {
  const [miniJackpot, setMiniJackpot] = useState(677030.0);

  useEffect(() => {
    const timer = setInterval(() => {
      setMiniJackpot((prev) => prev + Math.floor(Math.random() * 85) + 12);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <aside className="w-full space-y-3">
      {/* Widget 1: Hot Jackpot Recommendation */}
      <div className="rounded-2xl border-0 bg-[#161616] p-3 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)]">
        <div className="mb-2 flex items-center gap-2">
          <span className="text-lg" role="img" aria-label="gold coins">
            🪙
          </span>
          <h3 className="text-sm font-bold tracking-wide text-white">
            แนะนำเกมแตกดี!
          </h3>
        </div>

        {/* Featured Jackpot Game Card */}
        <div className="relative flex items-center gap-2 rounded-xl border-0 bg-[#0e0e0e] p-2 shadow-inner">
          <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#1e1e1e] text-2xl">
            🀄
          </div>

          <div className="min-w-0 flex-1">
            <h4 className="truncate text-sm font-bold text-white">
              Mahjong Ways 2
            </h4>
            <p className="font-mono text-[10px] text-zinc-400">
              User: *****974*****
            </p>
            <div className="mt-0.5">
              <span className="block text-[10px] font-medium text-zinc-400">
                ยอดแจ็คพ็อต
              </span>
              <span className="font-mono text-sm font-extrabold tracking-tight text-purple-300">
                {miniJackpot.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </div>
          </div>

          <button
            type="button"
            aria-label="เล่นเกมแนะนำ"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border-0 bg-[#f9c93c] pl-0.5 text-[#26262a] shadow-none transition-transform hover:scale-105 active:scale-95"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Widget 2: Featured Activities / Quests */}
      <div className="rounded-2xl border-0 bg-[#161616] p-3 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)]">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base">🎯</span>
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

        {/* 5 Activity Tiles Grid */}
        <div className="grid grid-cols-5 gap-1.5">
          {ACTIVITIES.map((act) => (
            <div
              key={act.id}
              className="group flex cursor-pointer flex-col items-center justify-center rounded-lg border-0 bg-[#0e0e0e] p-1 transition-all hover:bg-[#1e1e1e]"
            >
              <span className="text-xl transition-transform group-hover:scale-110">
                {act.emoji}
              </span>
              <span className="mt-0.5 w-full truncate text-center text-[9px] font-semibold text-zinc-300 group-hover:text-white">
                {act.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Widget 3: Featured Promotions List */}
      <div className="rounded-2xl border-0 bg-[#161616] p-3 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)]">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base">📢</span>
            <h3 className="text-sm font-bold tracking-wide text-white">
              โปรโมชั่นที่น่าสนใจ
            </h3>
          </div>
          <button className="text-xs font-semibold text-purple-300 hover:text-white underline cursor-pointer">
            ดูทั้งหมด
          </button>
        </div>

        <div className="space-y-1.5">
          {PROMOTIONS.map((promo) => (
            <div
              key={promo.id}
              className="group flex cursor-pointer items-center gap-2 rounded-xl border-0 bg-[#0e0e0e] p-2 transition-all hover:bg-[#1e1e1e]"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#161616] text-xl">
                {promo.emoji}
              </div>

              <div className="min-w-0 flex-1 pr-1">
                <span className="mb-0.5 inline-block rounded-md bg-[#1e1e1e] px-1.5 py-px text-[9px] font-bold text-purple-300">
                  {promo.tag}
                </span>
                <h4 className="truncate text-xs font-bold text-white transition-colors group-hover:text-purple-300 sm:text-sm">
                  {promo.title}
                </h4>
                <p className="truncate text-[10px] text-zinc-400">
                  {promo.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};
