"use client";

import React, { useMemo, useState } from "react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { HeaderBar } from "@/components/layout/HeaderBar";
import { Footer } from "@/components/layout/Footer";
import { Calendar, CheckCircle2, ChevronRight, Info } from "lucide-react";
import { CheckInDayCard, type CheckInDayState } from "@/components/check-in/CheckInDayCard";
import { CheckInHeroArt, CheckInGemIcon } from "@/components/check-in/CheckInGemArt";
import { CheckInMilestoneTrack } from "@/components/check-in/CheckInMilestoneTrack";

const WEEKLY_MILESTONE_REWARD = 20;

export default function CheckInPage() {
  const [isTodayClaimed, setIsTodayClaimed] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [claimedBonus, setClaimedBonus] = useState(0);

  const days: CheckInDayState[] = useMemo(
    () => [
      { day: "จ.", reward: 5, isWeekBonus: false, isClaimed: true, isToday: false },
      { day: "อ.", reward: 5, isWeekBonus: false, isClaimed: isTodayClaimed, isToday: true },
      { day: "พ.", reward: 5, isWeekBonus: false, isClaimed: false, isToday: false },
      { day: "พฤ.", reward: 5, isWeekBonus: false, isClaimed: false, isToday: false },
      { day: "ศ.", reward: 5, isWeekBonus: false, isClaimed: false, isToday: false },
      { day: "ส.", reward: 5, isWeekBonus: false, isClaimed: false, isToday: false },
      { day: "อา.", reward: WEEKLY_MILESTONE_REWARD, isWeekBonus: true, isClaimed: false, isToday: false },
    ],
    [isTodayClaimed],
  );

  const milestones = useMemo(
    () => [
      { days: 7, reward: 20 },
      { days: 14, reward: 30 },
      { days: 21, reward: 40 },
      { days: 28, reward: 70 },
    ],
    [],
  );

  const streakDays = isTodayClaimed ? 2 : 1;
  const weekProgress = streakDays / 7;
  const remainingForBonus = Math.max(0, 7 - streakDays);

  const handleClaimToday = () => {
    if (isTodayClaimed) return;
    setIsTodayClaimed(true);
    setClaimedBonus(5);
    setShowCelebration(true);
    window.setTimeout(() => setShowCelebration(false), 3500);
  };

  const rowTop = days.slice(0, 3);
  const rowBottom = days.slice(3, 7);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--surface-0)] text-white selection:bg-[var(--Main-Primary)] selection:text-[var(--cta-gold-fg)]">
      <HeaderBar />

      <main className="mx-auto w-full max-w-lg flex-1 px-3.5 py-3 sm:px-5 sm:py-5">
        <Breadcrumb
          items={[{ label: "หน้าแรก", href: "/" }, { label: "เช็คอินรายวัน" }]}
          shareTitle="เช็คอินรายวัน รับเพชรฟรี - XGAMBET PRO"
        />

        {/* หัวข้อ + ความคืบหน้าสัปดาห์ */}
        <section className="mt-2 mb-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-start gap-3">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-[var(--radius-card)] border border-white/[0.06] bg-[var(--surface-2)] text-[var(--Main-Primary)]">
                <Calendar className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h1 className="text-xl font-black tracking-wide text-white sm:text-2xl">เช็คอินรายวัน</h1>
                <p className="mt-0.5 text-xs text-zinc-400 sm:text-[13px]">เช็คอินต่อเนื่องรับเพชรโบนัสพิเศษ</p>
                <p className="mt-1 text-xs font-medium text-zinc-300 sm:text-[13px]">
                  อีก{" "}
                  <span className="font-extrabold text-white">{remainingForBonus} วัน</span> ได้โบนัส{" "}
                  <span className="font-extrabold text-[var(--gold-300)]">เพชร {WEEKLY_MILESTONE_REWARD}</span>
                </p>
              </div>
            </div>
            <CheckInHeroArt />
          </div>

          <div className="mt-4 flex items-center gap-3">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--surface-2)] p-px">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[var(--gold-500)] via-[var(--gold-400)] to-[var(--Main-Primary)] transition-all duration-500"
                style={{ width: `${weekProgress * 100}%` }}
              />
            </div>
            <span className="shrink-0 font-mono text-xs font-bold text-zinc-300 sm:text-sm">
              <strong className="text-white">{streakDays}</strong> / 7 วัน
            </span>
          </div>
        </section>

        {/* กริด 7 วัน — แถวบน 3 · แถวล่าง 4 (ตาม layout อ้างอิง) */}
        <section className="mb-4 space-y-2 select-none" aria-label="รางวัลรายสัปดาห์">
          <div className="grid grid-cols-3 gap-2">
            {rowTop.map((item) => (
              <CheckInDayCard key={item.day} item={item} onClaim={handleClaimToday} />
            ))}
          </div>
          <div className="grid grid-cols-4 gap-2">
            {rowBottom.map((item) => (
              <CheckInDayCard key={item.day} item={item} onClaim={handleClaimToday} />
            ))}
          </div>
        </section>

        <section className="mb-4">
          <CheckInMilestoneTrack milestones={milestones} streakDays={streakDays} />
        </section>

        <section className="pb-3">
          <button
            type="button"
            onClick={handleClaimToday}
            disabled={isTodayClaimed}
            className={`flex h-12 w-full items-center justify-center gap-2 rounded-full border-0 text-[15px] font-extrabold transition-transform ${
              isTodayClaimed
                ? "cursor-not-allowed bg-[var(--surface-2)] text-zinc-500"
                : "gold-tab gold-tab--cta m-press cursor-pointer active:scale-[0.98]"
            }`}
          >
            {isTodayClaimed ? (
              <>
                <CheckCircle2 className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                <span>วันนี้รับรางวัลแล้ว (พบกันใหม่พรุ่งนี้)</span>
              </>
            ) : (
              <>
                <span>กดรับรางวัลวันนี้</span>
                <ChevronRight className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
              </>
            )}
          </button>
        </section>

        <section className="my-2 rounded-[var(--radius-card)] border border-white/[0.04] bg-[var(--surface-1)] p-3.5 text-xs text-zinc-400 sm:p-4">
          <div className="flex items-center gap-1.5 pb-1 text-xs font-bold text-zinc-300">
            <Info className="h-3.5 w-3.5 text-[var(--Main-Primary)]" aria-hidden="true" />
            <span>กติกาการเช็คอิน</span>
          </div>
          <ul className="list-inside list-disc space-y-1 text-[11px] sm:text-xs">
            <li>เช็คอินได้วันละ 1 ครั้ง โดยระบบจะรีเซ็ตสิทธิ์ทุกเที่ยงคืน (00:00 น.)</li>
            <li>เช็คอินต่อเนื่องครบ 7 วัน รับโบนัสเพชรกล่องใหญ่ทันที</li>
            <li>เพชรสามารถนำไปแลกของรางวัลในร้านค้า หรือหมุนวงล้อเสี่ยงโชคได้</li>
          </ul>
        </section>
      </main>

      {showCelebration && (
        <div
          className="fixed inset-0 z-50 flex animate-fade-in items-center justify-center bg-black/75 p-4 backdrop-blur-[2px] select-none"
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkin-success-title"
        >
          <div className="m-dialog-panel relative w-full max-w-[340px] rounded-[24px] border-0 p-6 text-center shadow-[0_20px_50px_rgba(0,0,0,0.85)] animate-scale-up">
            <div className="relative mx-auto mb-3 h-16 w-16">
              <CheckInGemIcon className="relative h-16 w-16" />
            </div>

            <h3 id="checkin-success-title" className="text-lg font-black text-white">เช็คอินสำเร็จ!</h3>
            <p className="mt-1 text-xs text-zinc-400">คุณได้รับรางวัลประจำวัน</p>

            <div className="my-3 rounded-[var(--radius-card)] border border-[var(--Main-Primary)]/25 bg-[var(--surface-2)] p-3">
              <span className="font-mono text-2xl font-black text-display-accent">+{claimedBonus} เพชร</span>
            </div>

            <p className="text-xs text-zinc-300">
              เช็คอินต่อเนื่องอีก <strong className="text-white">{remainingForBonus} วัน</strong>{" "}
              เพื่อรับโบนัสใหญ่!
            </p>

            <button
              type="button"
              onClick={() => setShowCelebration(false)}
              className="gold-tab gold-tab--cta m-press mt-4 h-11 w-full cursor-pointer rounded-full border-0 text-sm font-extrabold active:scale-[0.98]"
            >
              ตกลง
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
