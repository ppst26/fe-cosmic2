"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { HeaderBar } from "@/components/layout/HeaderBar";
import { Footer } from "@/components/layout/Footer";
import {
  Calendar,
  Sparkles,
  Check,
  Lock,
  Gift,
  Trophy,
  CheckCircle2,
  ChevronRight,
  Info,
  Clock,
  ArrowRight,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function CheckInPage() {
  const { user } = useAuth();

  // State: Has today (Tuesday) been claimed?
  const [isTodayClaimed, setIsTodayClaimed] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [claimedBonus, setClaimedBonus] = useState(0);

  // 7 Days Check-in Data
  const days = [
    { day: "จ.", reward: 5, isSpecial: false, isClaimed: true, isToday: false },
    { day: "อ.", reward: 5, isSpecial: false, isClaimed: isTodayClaimed, isToday: true },
    { day: "พ.", reward: 5, isSpecial: false, isClaimed: false, isToday: false },
    { day: "พฤ.", reward: 5, isSpecial: false, isClaimed: false, isToday: false },
    { day: "ศ.", reward: 5, isSpecial: false, isClaimed: false, isToday: false },
    { day: "ส.", reward: 5, isSpecial: false, isClaimed: false, isToday: false },
    { day: "อา.", reward: 20, isSpecial: true, isClaimed: false, isToday: false },
  ];

  // Cumulative Milestones
  const milestones = [
    { days: 7, reward: 20, isCurrent: true, isUnlocked: false },
    { days: 14, reward: 30, isCurrent: false, isUnlocked: false },
    { days: 21, reward: 40, isCurrent: false, isUnlocked: false },
    { days: 28, reward: 70, isCurrent: false, isUnlocked: false },
  ];

  const currentDayCount = isTodayClaimed ? 2 : 1;
  const progressPercent = (currentDayCount / 7) * 100;
  const remainingForBonus = 7 - currentDayCount;

  const handleClaimToday = () => {
    if (isTodayClaimed) return;
    setIsTodayClaimed(true);
    setClaimedBonus(5);
    setShowCelebration(true);
    setTimeout(() => {
      setShowCelebration(false);
    }, 3500);
  };

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white flex flex-col selection:bg-purple-500 selection:text-[#26262a]">
      {/* 1. Global Header Bar */}
      <HeaderBar />

      <main className="flex-1 w-full max-w-xl mx-auto px-3.5 sm:px-5 py-3 sm:py-5">
        {/* 2. Breadcrumbs Bar */}
        <Breadcrumb
          items={[
            { label: "หน้าแรก", href: "/" },
            { label: "เช็คอินรายวัน" },
          ]}
          shareTitle="เช็คอินรายวัน รับเพชรฟรี - XGAMBET PRO"
        />

        {/* 3. Header Section (No heavy outer wrapper card / border as requested) */}
        <div className="mt-2 mb-4">
          <div className="flex items-start justify-between gap-3">
            {/* Title & Streak Info */}
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#161616] flex items-center justify-center text-purple-400 shrink-0">
                <Calendar className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-white tracking-wide">
                  เช็คอินรายวัน
                </h1>
                <p className="text-xs sm:text-[13px] text-zinc-400 mt-0.5">
                  เช็คอินต่อเนื่องรับเพชรโบนัสพิเศษ
                </p>
                <p className="text-xs sm:text-[13px] text-zinc-300 font-medium mt-1">
                  อีก <span className="font-extrabold text-white">{remainingForBonus} วัน</span> ได้โบนัส{" "}
                  <span className="text-purple-300 font-extrabold">เพชร 20</span>
                </p>
              </div>
            </div>

            {/* Right Diamond Treasure Graphic Mock */}
            <div className="relative shrink-0 select-none">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-purple-600/30 via-purple-900/20 to-transparent flex items-center justify-center relative overflow-hidden">
                {/* Glow & Sparkles */}
                <div className="absolute inset-0 bg-purple-500/10 rounded-full filter blur-md" />
                <div className="text-3xl sm:text-4xl filter drop-shadow-[0_4px_10px_rgba(249,201,60,0.5)]">
                  💎
                </div>
                <span className="absolute top-1 right-1 text-sm animate-pulse">✨</span>
              </div>
            </div>
          </div>

          {/* Progress Bar & Day Counter */}
          <div className="mt-4 flex items-center gap-3">
            <div className="flex-1 h-2 rounded-full bg-[#161616] overflow-hidden p-0.5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-purple-500 via-purple-400 to-indigo-400 transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="text-xs sm:text-sm font-bold text-zinc-300 font-mono shrink-0">
              <strong className="text-white">{currentDayCount}</strong> / 7 วัน
            </span>
          </div>
        </div>

        {/* 4. Weekly 7-Day Check-in Row (จ. - อา.) */}
        <div className="grid grid-cols-7 gap-1.5 sm:gap-2 my-4 select-none">
          {days.map((item, index) => {
            const isDone = item.isClaimed;
            const isClickable = item.isToday && !item.isClaimed;

            return (
              <div
                key={index}
                onClick={isClickable ? handleClaimToday : undefined}
                className={`relative rounded-2xl p-1.5 sm:p-2.5 flex flex-col items-center justify-between text-center transition-all ${
                  item.isToday && !isDone
                    ? "bg-[#181818] ring-2 ring-purple-500/70 shadow-[0_0_15px_rgba(249,201,60,0.25)] cursor-pointer active:scale-95"
                    : isDone
                    ? "bg-[#131313] opacity-80"
                    : "bg-[#161616]"
                }`}
                style={{ minHeight: "115px" }}
              >
                {/* Checkmark badge for completed days */}
                {isDone && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-purple-600 text-[#26262a] flex items-center justify-center shadow-sm">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                )}

                {/* Day of Week */}
                <span className="text-xs sm:text-[13px] font-bold text-zinc-300">
                  {item.day}
                </span>

                {/* Diamond / Gift Icon */}
                <div className="my-1.5 flex items-center justify-center">
                  {item.isSpecial ? (
                    <span className="text-2xl filter drop-shadow-sm animate-bounce">
                      🎁
                    </span>
                  ) : (
                    <span
                      className={`text-2xl filter drop-shadow-sm transition-transform ${
                        item.isToday && !isDone
                          ? "scale-110"
                          : isDone
                          ? "grayscale opacity-70"
                          : "opacity-40"
                      }`}
                    >
                      💎
                    </span>
                  )}
                </div>

                {/* Reward Amount */}
                <span
                  className={`text-xs font-black font-mono ${
                    item.isToday ? "text-purple-300" : isDone ? "text-zinc-400" : "text-zinc-500"
                  }`}
                >
                  +{item.reward}
                </span>

                {/* Status Pill Button */}
                <div className="mt-1 w-full">
                  {isDone ? (
                    <span className="block w-full py-0.5 rounded-lg bg-[#1e1e1e] text-[10px] font-bold text-zinc-400">
                      รับแล้ว
                    </span>
                  ) : item.isToday ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleClaimToday();
                      }}
                      className="w-full py-0.5 rounded-lg button-dark-purple text-[10px] font-black text-white cursor-pointer active:scale-95"
                    >
                      กดรับ
                    </button>
                  ) : (
                    <span className="block w-full py-0.5 rounded-lg bg-[#1b1b1b] text-[10px] font-semibold text-zinc-600">
                      รอรับ
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* 5. Cumulative Check-in Rewards Section (รางวัลเช็คอินสะสม) */}
        <div className="rounded-[20px] bg-[#161616] p-4 sm:p-5 my-4">
          <div className="text-center pb-3">
            <h2 className="text-sm sm:text-base font-black text-white flex items-center justify-center gap-1.5">
              <span className="text-purple-400 text-xs">✦</span>
              <span>🎁</span>
              <span>รางวัลเช็คอินสะสม</span>
              <span className="text-purple-400 text-xs">✦</span>
            </h2>
            <p className="text-[11px] sm:text-xs text-zinc-400 mt-0.5">
              เช็คอินครบตามกำหนด รับเพชรโบนัสใหญ่
            </p>
          </div>

          {/* 4 Milestones Timeline */}
          <div className="relative pt-4 pb-2">
            {/* Connecting Track Line */}
            <div className="absolute top-[48px] left-[12%] right-[12%] h-1 bg-[#1e1e1e] rounded-full -z-0" />

            <div className="grid grid-cols-4 gap-2 relative z-10 select-none">
              {milestones.map((m, idx) => (
                <div key={idx} className="flex flex-col items-center text-center">
                  {/* Top Reward Pill */}
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-extrabold mb-2.5 ${
                      m.isCurrent
                        ? "bg-purple-500/20 text-purple-300 ring-1 ring-purple-500/40"
                        : "bg-[#1e1e1e] text-zinc-400"
                    }`}
                  >
                    เพชร {m.reward}
                  </span>

                  {/* Milestone Icon Node */}
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center transition-all ${
                      m.isCurrent
                        ? "bg-gradient-to-br from-purple-600 to-indigo-700 text-[#26262a] ring-4 ring-purple-500/20 shadow-[0_0_15px_rgba(249,201,60,0.4)]"
                        : "bg-[#181818] text-zinc-500"
                    }`}
                  >
                    {m.isCurrent ? (
                      <span className="text-lg">🎁</span>
                    ) : (
                      <Lock className="w-4 h-4 text-zinc-600" />
                    )}
                  </div>

                  {/* Milestone Label */}
                  <span className="text-[11px] sm:text-xs font-bold text-zinc-300 mt-2">
                    เช็คอิน {m.days} วัน
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 6. Primary Action Button (กดรับรางวัลวันนี้) */}
        <div className="pt-1 pb-3">
          <button
            type="button"
            onClick={handleClaimToday}
            disabled={isTodayClaimed}
            className={`w-full h-12 rounded-xl text-[15px] font-black cursor-pointer border-0 flex items-center justify-center gap-2 transition-all ${
              isTodayClaimed
                ? "bg-[#161616] text-zinc-500 cursor-not-allowed"
                : "button-dark-purple active:scale-98"
            }`}
          >
            {isTodayClaimed ? (
              <>
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>วันนี้รับรางวัลแล้ว (พบกันใหม่พรุ่งนี้)</span>
              </>
            ) : (
              <>
                <span>กดรับรางวัลวันนี้</span>
                <ChevronRight className="w-5 h-5 stroke-[2.5]" />
              </>
            )}
          </button>
        </div>

        {/* 7. Check-in Rules Collapsible Card */}
        <div className="rounded-[18px] bg-[#121212] p-3.5 sm:p-4 my-2 text-xs text-zinc-400 space-y-1.5">
          <div className="flex items-center gap-1.5 text-zinc-300 font-bold text-xs pb-1">
            <Info className="w-3.5 h-3.5 text-purple-400" />
            <span>กติกาการเช็คอิน</span>
          </div>
          <ul className="space-y-1 text-[11px] sm:text-xs text-zinc-400 list-disc list-inside">
            <li>เช็คอินได้วันละ 1 ครั้ง โดยระบบจะรีเซ็ตสิทธิ์ทุกเที่ยงคืน (00:00 น.)</li>
            <li>เช็คอินต่อเนื่องครบ 7 วัน รับโบนัสเพชรกล่องใหญ่ทันที</li>
            <li>เพชรสามารถนำไปแลกของรางวัลในร้านค้า หรือหมุนวงล้อเสี่ยงโชคได้</li>
          </ul>
        </div>
      </main>

      {/* 8. Celebration Modal Toast */}
      {showCelebration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-[3px] animate-fade-in select-none">
          <div className="relative w-full max-w-[340px] rounded-[24px] bg-[#161616] p-6 text-center shadow-[0_20px_50px_rgba(0,0,0,0.85)] animate-scale-up">
            <div className="w-16 h-16 rounded-full bg-purple-400 text-[#26262a] flex items-center justify-center mx-auto mb-3">
              <span className="text-3xl">💎</span>
            </div>

            <h3 className="text-lg font-black text-white">เช็คอินสำเร็จ!</h3>
            <p className="text-xs text-zinc-400 mt-1">คุณได้รับรางวัลประจำวัน</p>

            <div className="my-3 p-3 rounded-2xl bg-purple-950/40 border border-purple-500/30">
              <span className="text-2xl font-black font-mono text-purple-300">
                +{claimedBonus} เพชร
              </span>
            </div>

            <p className="text-xs text-zinc-300">
              เช็คอินต่อเนื่องอีก <strong className="text-white">5 วัน</strong> เพื่อรับโบนัสใหญ่!
            </p>

            <button
              type="button"
              onClick={() => setShowCelebration(false)}
              className="w-full h-11 rounded-xl button-dark-purple font-extrabold text-sm cursor-pointer border-0 mt-4 active:scale-95 transition-transform"
            >
              ตกลง
            </button>
          </div>
        </div>
      )}

      {/* 9. Footer */}
      <Footer />
    </div>
  );
}
