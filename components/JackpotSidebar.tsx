"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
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
    <aside className="w-full space-y-4">
      {/* Widget 1: Hot Jackpot Recommendation */}
      <div className="rounded-3xl border-0 bg-[#161616] p-4 sm:p-5 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)]">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xl" role="img" aria-label="gold coins">
            🪙
          </span>
          <h3 className="text-base font-bold text-white tracking-wide">
            แนะนำเกมแตกดี!
          </h3>
        </div>

        {/* Featured Jackpot Game Card */}
        <div className="relative rounded-full bg-[#0e0e0e] border-0 p-3 sm:p-3.5 flex items-center gap-3 shadow-inner">
          <div className="relative w-14 h-14 rounded-full bg-[#1e1e1e] flex items-center justify-center text-3xl flex-shrink-0">
            🀄
          </div>

          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-bold text-white truncate">
              Mahjong Ways 2
            </h4>
            <p className="text-[11px] text-zinc-400 font-mono">
              User: *****974*****
            </p>
            <div className="mt-1">
              <span className="text-[10px] text-zinc-400 block font-medium">
                ยอดแจ็คพ็อต
              </span>
              <span className="text-base font-extrabold text-purple-300 font-mono tracking-tight">
                {miniJackpot.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </div>
          </div>

          <button className="w-10 h-10 rounded-full bg-[#f9c93c] hover:bg-[#f9c93c] text-[#26262a] flex items-center justify-center flex-shrink-0 hover:scale-105 active:scale-95 transition-transform cursor-pointer pl-0.5 border-0 shadow-none">
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Widget 2: Featured Activities / Quests */}
      <div className="rounded-3xl border-0 bg-[#161616] p-4 sm:p-5 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-lg">🎯</span>
            <h3 className="text-base font-bold text-white tracking-wide">
              กิจกรรมที่น่าสนใจ
            </h3>
          </div>
          <Link
            href="/activities"
            className="text-xs font-semibold text-purple-300 hover:text-white underline cursor-pointer no-underline"
          >
            ดูทั้งหมด
          </Link>
        </div>

        {/* 5 Activity Tiles Grid */}
        <div className="grid grid-cols-5 gap-2">
          {ACTIVITIES.map((act) => (
            <div
              key={act.id}
              className="group flex flex-col items-center justify-center p-2 rounded-2xl bg-[#0e0e0e] border-0 hover:bg-[#1e1e1e] cursor-pointer transition-all"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">
                {act.emoji}
              </span>
              <span className="text-[10px] font-semibold text-zinc-300 group-hover:text-white text-center mt-1 truncate w-full">
                {act.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Widget 3: Featured Promotions List */}
      <div className="rounded-3xl border-0 bg-[#161616] p-4 sm:p-5 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-lg">📢</span>
            <h3 className="text-base font-bold text-white tracking-wide">
              โปรโมชั่นที่น่าสนใจ
            </h3>
          </div>
          <button className="text-xs font-semibold text-purple-300 hover:text-white underline cursor-pointer">
            ดูทั้งหมด
          </button>
        </div>

        <div className="space-y-2.5">
          {PROMOTIONS.map((promo) => (
            <div
              key={promo.id}
              className="group flex items-center gap-3 p-3 rounded-full bg-[#0e0e0e] border-0 hover:bg-[#1e1e1e] cursor-pointer transition-all"
            >
              {/* Promo Graphic Box */}
              <div
                className="w-12 h-12 rounded-full bg-[#161616] flex items-center justify-center text-2xl flex-shrink-0"
              >
                {promo.emoji}
              </div>

              {/* Promo Info */}
              <div className="flex-1 min-w-0 pr-2">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#1e1e1e] text-[9px] font-bold text-purple-300 mb-0.5">
                  {promo.tag}
                </span>
                <h4 className="text-xs sm:text-sm font-bold text-white truncate group-hover:text-purple-300 transition-colors">
                  {promo.title}
                </h4>
                <p className="text-[11px] text-zinc-400 truncate">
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
