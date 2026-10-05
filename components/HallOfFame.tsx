"use client";

import React, { useState, useEffect } from "react";
import { Trophy, Sparkles, TrendingUp } from "lucide-react";
import { INITIAL_HALL_OF_FAME_BETS, HallOfFameBet } from "@/data";

interface HallOfFameProps {
  className?: string;
}

export function HallOfFame({ className = "" }: HallOfFameProps) {
  // Live Jackpot counter state
  const [jackpotAmount, setJackpotAmount] = useState(12859040.0);
  const [recentBets, setRecentBets] = useState<HallOfFameBet[]>(INITIAL_HALL_OF_FAME_BETS);

  // Live dynamic jackpot increment
  useEffect(() => {
    const timer = setInterval(() => {
      setJackpotAmount((prev) => prev + Math.floor(Math.random() * 140) + 25.5);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  // Live new bets simulation (adding new wins at intervals)
  useEffect(() => {
    const betTimer = setInterval(() => {
      const sampleGames = [
        { name: "Forbidden Alchemy", cat: "สล็อต", coef: 2.11 },
        { name: "Dreams of Macau", cat: "สล็อต", coef: 3.44 },
        { name: "Hot Pepper", cat: "สล็อต", coef: 12.5 },
        { name: "Zeus Goes Wild", cat: "สล็อต", coef: 2.98 },
        { name: "Book Of Rebirth", cat: "สล็อต", coef: 4.97 },
        { name: "Treasures of Aztec", cat: "สล็อต", coef: 18.6 },
        { name: "Sexy Baccarat VIP", cat: "คาสิโน", coef: 1.95 },
      ];
      const sampleUsers = [
        "WinnerOffense",
        "LuckyDragon99",
        "GhostPlayer",
        "ZeusStriker",
        "CryptoVip_88",
        "CyberQueen",
        "Player***90",
        "Nova***88",
      ];
      const randomGame = sampleGames[Math.floor(Math.random() * sampleGames.length)];
      const randomUser = sampleUsers[Math.floor(Math.random() * sampleUsers.length)];
      const baseBet = (Math.floor(Math.random() * 25) + 5) * 100;
      const payoutVal = baseBet * randomGame.coef;

      const newBet: HallOfFameBet = {
        id: `live-${Date.now()}`,
        user: randomUser,
        avatar: "🥷",
        avatarBg: "bg-[#1f1f1f]",
        game: randomGame.name,
        gameCategory: randomGame.cat,
        coef: `x${randomGame.coef.toFixed(2)}`,
        coefNum: randomGame.coef,
        payout: payoutVal,
        currency: "THB",
        timeAgo: "เมื่อสักครู่",
      };

      setRecentBets((prev) => [newBet, ...prev.slice(0, 6)]);
    }, 3800);

    return () => clearInterval(betTimer);
  }, []);

  return (
    <div className={`w-full space-y-4 select-none ${className}`}>
      {/* ======================================================== */}
      {/* 1. การ์ดเดี่ยวด้านบน: ยอด JACKPOT (Solid Dark & Borderless) */}
      {/* ======================================================== */}
      <div className="relative rounded-3xl overflow-hidden bg-[#161616] p-5 sm:p-6 border-0 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)] group">
        {/* Top Header Row */}
        <div className="relative z-10 flex items-center justify-between mb-2">
          <div className="flex items-center gap-2.5">
            {/* Radiant Trophy Box */}
            <div className="w-9 h-9 rounded-full bg-[#1e1e1e] flex items-center justify-center text-amber-300 border-0">
              <Trophy className="w-4.5 h-4.5 fill-current text-amber-400" />
            </div>
            <div>
              <span className="text-[10px] sm:text-[11px] font-black tracking-widest text-purple-300 uppercase block drop-shadow-sm">
                GRAND PRIZE POOL
              </span>
              <h3 className="text-sm sm:text-base font-black text-white tracking-wide leading-none">
                ยอดแจ็คพอตสะสม
              </h3>
            </div>
          </div>

          {/* Live Pool Pulsing Badge (Solid Style, Borderless) */}
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0e0e0e] text-amber-300 text-[10px] sm:text-xs font-black border-0">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            <span>LIVE POOL</span>
          </div>
        </div>

        {/* Center: BIG PROMINENT JACKPOT AMOUNT (Solid Surface Contrast) */}
        <div className="relative z-10 py-3 text-center">
          <div className="inline-flex items-baseline justify-center gap-1.5 sm:gap-2">
            <span className="text-2xl sm:text-3xl font-black text-amber-400 drop-shadow-[0_2px_8px_rgba(245,158,11,0.5)]">
              ฿
            </span>
            <span className="text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight text-white font-mono drop-shadow-[0_4px_16px_rgba(234,179,8,0.3)]">
              {jackpotAmount.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
          </div>

          <p className="mt-1.5 text-xs sm:text-[13px] font-medium text-purple-200/80 flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>สะสมรวมทุกค่ายเกม สุ่มแจกผู้เล่นทุกชั่วโมง</span>
          </p>
        </div>

        {/* Multi-gradient Laser Progress Bar */}
        <div className="relative z-10 mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#0e0e0e] border-0">
          <div className="h-full w-[85%] rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-500 to-amber-400 animate-pulse" />
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. ส่วนด้านล่าง: Hall of Fame (ไม่มีการ์ดครอบ แสดงเป็นแถวๆ)  */}
      {/*    แบบลอยตรงกับพื้นหลังเหมือนรูปตัวอย่างก่อนหน้านี้          */}
      {/* ======================================================== */}
      <div className="w-full pt-1">
        {/* Header แนวนอน: ลอยตรงบนหน้าเว็บ ไม่มีการ์ดครอบ */}
        <div className="flex items-center justify-between px-1 mb-2.5">
          <div className="flex items-center gap-2">
            <span className="text-xl">👑</span>
            <h4 className="text-base sm:text-lg font-black text-white tracking-wide">
              Hall of Fame <span className="text-purple-400 text-xs sm:text-sm font-semibold">(ผู้ชนะล่าสุด)</span>
            </h4>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#161616] text-emerald-400 text-[11px] font-bold border-0">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>เรียลไทม์</span>
          </div>
        </div>

        {/* Table Column Headers (User, Game, Coef, Payout) ลอยอิสระ */}
        <div className="grid grid-cols-12 gap-2 px-3 sm:px-4 py-1.5 text-[11px] sm:text-xs font-bold text-zinc-400 uppercase tracking-wider">
          <div className="col-span-4">ผู้เล่น (USER)</div>
          <div className="col-span-4">เกม (GAME)</div>
          <div className="col-span-2 text-center">ตัวคูณ</div>
          <div className="col-span-2 text-right">ยอดชนะ</div>
        </div>

        {/* List Items: แสดงเป็นแถวๆ (Individual Row Cards) ไม่มีกล่องใหญ่ครอบ */}
        <div className="space-y-2 sm:space-y-2.5 mt-1">
          {recentBets.map((bet) => (
            <div
              key={bet.id}
              className="group grid grid-cols-12 items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-[#161616] hover:bg-[#1e1e1e] border-0 transition-all duration-300 transform hover:-translate-y-0.5 shadow-[0_4px_18px_rgba(0,0,0,0.35)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
            >
              {/* Col 1: User Avatar + Name */}
              <div className="col-span-4 flex items-center gap-2.5 min-w-0">
                <div
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#1f1f1f] flex items-center justify-center text-base flex-shrink-0 border-0 group-hover:scale-105 transition-transform"
                >
                  {bet.avatar}
                </div>
                <span className="text-xs sm:text-[13px] font-extrabold text-white truncate group-hover:text-purple-300 transition-colors">
                  {bet.user}
                </span>
              </div>

              {/* Col 2: Game Name */}
              <div className="col-span-4 min-w-0 pr-1">
                <span className="block text-xs sm:text-[13px] font-bold text-white/95 truncate">
                  {bet.game}
                </span>
                <span className="block text-[10px] text-zinc-400 truncate">
                  {bet.gameCategory}
                </span>
              </div>

              {/* Col 3: Coef Multiplier Pill (Solid Style) */}
              <div className="col-span-2 flex justify-center">
                <span
                  className={`inline-block px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-black shadow-none ${
                    bet.coefNum >= 10
                      ? "bg-amber-500/20 text-amber-300"
                      : "bg-[#212121] text-purple-300"
                  }`}
                >
                  {bet.coef}
                </span>
              </div>

              {/* Col 4: Payout Amount with Currency Badge */}
              <div className="col-span-2 flex items-center justify-end gap-1 text-right min-w-0">
                <span className="text-[11px] sm:text-xs font-bold text-emerald-400">
                  ฿
                </span>
                <span className="text-xs sm:text-sm font-black text-emerald-400 font-mono tracking-tight truncate">
                  {bet.payout >= 1000
                    ? bet.payout.toLocaleString("en-US", { maximumFractionDigits: 0 })
                    : bet.payout.toFixed(2)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
