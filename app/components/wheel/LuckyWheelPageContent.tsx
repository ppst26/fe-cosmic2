"use client";

import React, { useCallback, useState } from "react";
import Link from "@/lib/i18n/navigation";
import { ArrowLeft } from "lucide-react";
import {
  type WheelPrizeHistoryRow,
  type WheelSegment,
  type WheelSpinMethod,
} from "@/app/data/luckyWheelMockData";
import { fetchWheel } from "@/lib/api/wheel";
import { formatGemsBalance } from "@/lib/formatGemsBalance";
import { CosmicFortuneWheel } from "./CosmicFortuneWheel";
import { LuckyWheelLiveWinners } from "./LuckyWheelLiveWinners";
import { LuckyWheelPrizeHistory } from "./LuckyWheelPrizeHistory";

/**
 * หน้าเล่นวงล้อพารวย — state & logic parity กับ glass `LuckyWheelPageContent`
 */
export function LuckyWheelPageContent({ embedded = false }: { embedded?: boolean }) {
  const wheel = fetchWheel();
  const segmentDeg = 360 / wheel.segments.length;
  const [gemsBalance, setGemsBalance] = useState(wheel.initialGems);
  const [ticketCount, setTicketCount] = useState(wheel.initialTickets);
  const [spinMethod, setSpinMethod] = useState<WheelSpinMethod>("ticket");
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);
  const [lastWin, setLastWin] = useState<string | null>(null);
  const [recentHistoryRows, setRecentHistoryRows] = useState<WheelPrizeHistoryRow[]>([]);

  const currentGemsCost = wheel.gemsPerSpin;
  const currentTicketCost = wheel.ticketsPerSpin;

  const canAfford =
    spinMethod === "gems"
      ? gemsBalance >= currentGemsCost
      : ticketCount >= currentTicketCost && ticketCount > 0;

  const handleSpin = useCallback(() => {
    if (spinning || !canAfford) return;

    const targetIndex = Math.floor(Math.random() * wheel.segments.length);
    const segment: WheelSegment = wheel.segments[targetIndex];
    const extraTurns = 5 * 360;
    const targetAngle = 360 - targetIndex * segmentDeg - segmentDeg / 2;
    const currentMod = ((rotation % 360) + 360) % 360;
    const delta = (targetAngle - currentMod + 360) % 360;
    const nextRotation = rotation + extraTurns + delta;

    if (spinMethod === "gems") {
      setGemsBalance((b) => Math.max(0, b - currentGemsCost));
    } else {
      setTicketCount((t) => Math.max(0, t - currentTicketCost));
    }

    setSpinning(true);
    setRotation(nextRotation);

    window.setTimeout(() => {
      setSpinning(false);
      setLastWin(`ยินดีด้วย! คุณได้รับ ${segment.label}`);
      const row: WheelPrizeHistoryRow = {
        id: `ph-${Date.now()}`,
        atLabel: "เมื่อสักครู่",
        prizeKind: segment.kind,
        prizeName: segment.kind === "gems" ? "เพชร" : "เครดิต",
        amount: segment.label.replace(/[^\d.]/g, "") || "—",
        method: spinMethod,
      };
      setRecentHistoryRows((prev) => [row, ...prev].slice(0, 5));
    }, 4200);
  }, [canAfford, currentGemsCost, currentTicketCost, rotation, segmentDeg, spinMethod, spinning, wheel.segments]);

  return (
    <div className={`lucky-wheel-page ${embedded ? "lucky-wheel-page--embedded" : ""}`}>
      <div className="relative flex w-full items-center justify-between gap-3 px-1 py-1 sm:px-2">
        <Link
          href="/"
          className="flex h-10 w-10 shrink-0 items-center justify-start text-white hover:text-white/80 active:scale-90 transition-transform"
          aria-label="ย้อนกลับไปหน้าแรก"
        >
          <ArrowLeft className="h-6 w-6" />
        </Link>
        <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center text-center pointer-events-none">
          <h1 className="text-base font-black text-white sm:text-lg leading-tight">วงล้อพารวย</h1>
          <p className="hidden text-xs sm:text-[13px] text-zinc-400 sm:block">หมุนลุ้นรับรางวัลใหญ่ทุกวัน</p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/gems-store"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-purple-500/30 bg-[#141414]/90 px-3 text-white shadow-[0_0_12px_rgba(249,201,60,0.15)] transition-all hover:border-purple-400/60 hover:bg-[#1b1b1b] active:scale-95"
            aria-label="ยอดเพชรของคุณ"
          >
            <GoldGemIcon className="h-3.5 w-3.5 shrink-0 text-sky-400" />
            <span className="text-xs font-bold text-white tabular-nums tracking-tight">
              {formatGemsBalance(gemsBalance)}
            </span>
          </Link>

          <div
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-purple-500/30 bg-[#141414]/90 px-3 text-white shadow-[0_0_12px_rgba(249,201,60,0.15)]"
            aria-label="จำนวนตั๋วของคุณ"
          >
            <GoldTicketIcon className="h-3.5 w-3.5 shrink-0 text-purple-400" />
            <span className="text-xs font-bold text-white tabular-nums tracking-tight">{ticketCount}</span>
          </div>
        </div>
      </div>

      <div className="flex w-full flex-col items-center">
        <div className="relative flex w-full max-w-[380px] sm:max-w-[420px] flex-col items-center justify-center pt-2">
          <button
            type="button"
            onClick={() => setTermsOpen((prev) => !prev)}
            className="absolute right-1 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-purple-500/30 bg-[#141414]/80 text-purple-300 backdrop-blur-md transition-colors hover:border-purple-400 hover:text-white active:scale-95 cursor-pointer"
            aria-label="กติกาและเงื่อนไข"
            title="กติกาและเงื่อนไข"
          >
            <span className="text-xs font-serif font-medium italic">i</span>
          </button>

          <CosmicFortuneWheel
            segments={wheel.segments}
            rotationDeg={rotation}
            spinning={spinning}
            onCenterClick={handleSpin}
            centerDisabled={!canAfford}
          />

          <div className="mt-2 flex items-center justify-center gap-1.5" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#f9c93c] shadow-[0_0_6px_rgba(249,201,60,0.8)]" />
          </div>
        </div>

        <div
          role="tablist"
          aria-label="เลือกวิธีหมุนวงล้อ"
          className="my-3.5 flex items-center rounded-2xl border border-purple-500/20 bg-[#111111]/90 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={spinMethod === "gems"}
            onClick={() => setSpinMethod("gems")}
            className={`rounded-xl px-5 py-2 text-xs font-bold sm:text-sm transition-all cursor-pointer border-0 ${
              spinMethod === "gems"
                ? "border border-[#f9c93c] bg-gradient-to-r from-[#f9c93c]/40 to-[#f9c93c]/30 text-purple-200 shadow-[0_0_14px_rgba(249,201,60,0.35)]"
                : "text-white/60 hover:text-white bg-transparent"
            }`}
          >
            เพชร ×{wheel.gemsPerSpin.toFixed(2)}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={spinMethod === "ticket"}
            onClick={() => setSpinMethod("ticket")}
            className={`rounded-xl px-5 py-2 text-xs font-bold sm:text-sm transition-all cursor-pointer border-0 ${
              spinMethod === "ticket"
                ? "border border-[#f9c93c] bg-gradient-to-r from-[#f9c93c]/40 to-[#f9c93c]/30 text-purple-200 shadow-[0_0_14px_rgba(249,201,60,0.35)]"
                : "text-white/60 hover:text-white bg-transparent"
            }`}
          >
            ตั๋ว ×{wheel.ticketsPerSpin}
          </button>
        </div>

        <div className="flex w-full max-w-[340px] flex-col items-center">
          <button
            type="button"
            disabled={spinning}
            onClick={() => {
              if (!canAfford) {
                if (spinMethod === "ticket") setSpinMethod("gems");
                return;
              }
              handleSpin();
            }}
            className={`w-full h-12 rounded-xl button-dark-purple flex flex-col items-center justify-center gap-0.5 text-[15px] font-extrabold border-0 cursor-pointer active:scale-[0.98] transition-transform disabled:opacity-70 ${
              !canAfford && !spinning ? "opacity-60" : ""
            }`}
          >
            <span>{spinning ? "กำลังหมุน…" : "หมุนเลย"}</span>
            <span className="text-[11px] font-bold text-white/80">
              {spinMethod === "ticket"
                ? `ใช้ตั๋ว ${wheel.ticketsPerSpin} ใบ`
                : `ใช้ ${wheel.gemsPerSpin.toFixed(2)} เพชร`}
            </span>
          </button>

          {spinMethod === "ticket" && ticketCount <= 0 ? (
            <button
              type="button"
              onClick={() => setSpinMethod("gems")}
              className="mt-2.5 text-xs font-bold text-purple-300 underline decoration-purple-400/40 underline-offset-4 transition-colors hover:text-purple-200 cursor-pointer border-0 bg-transparent"
            >
              ไม่มีตั๋ว ลองหมุนด้วยเพชร
            </button>
          ) : spinMethod === "gems" && gemsBalance < currentGemsCost ? (
            <Link
              href="/gems-store"
              className="mt-2.5 text-xs font-bold text-purple-300 underline decoration-purple-400/40 underline-offset-4 transition-colors hover:text-purple-200"
            >
              เพชรไม่เพียงพอ ลองเติมเพชร
            </Link>
          ) : (
            <span className="mt-2.5 text-xs text-zinc-400">หมุนสนุก ลุ้นรับของรางวัลได้ทุกวัน</span>
          )}

          {lastWin ? (
            <div className="mt-2 text-center text-xs font-bold text-emerald-400 animate-fade-in" role="status">
              {lastWin}
            </div>
          ) : null}
        </div>
      </div>

      {termsOpen ? (
        <section className="mx-auto w-full max-w-[640px] overflow-hidden rounded-2xl border border-white/[0.06] bg-[#151515] p-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
            <h2 className="text-sm font-extrabold text-white">กติกาและเงื่อนไขการหมุนวงล้อ</h2>
            <button
              type="button"
              onClick={() => setTermsOpen(false)}
              className="text-xs text-zinc-400 hover:text-white cursor-pointer border-0 bg-transparent"
            >
              ปิด
            </button>
          </div>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-zinc-400">
            {wheel.terms.map((line) => (
              <li key={line} className="flex gap-2">
                <span className="text-amber-400" aria-hidden="true">•</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <div className="mx-auto flex w-full max-w-[640px] flex-col gap-4 pt-4 lg:max-w-none lg:grid lg:grid-cols-2 lg:gap-5">
        <LuckyWheelPrizeHistory extraRows={recentHistoryRows} />
        <LuckyWheelLiveWinners />
      </div>

      <p className="pt-2 text-center text-xs text-zinc-500">ตัวอย่างรางวัลและยอดกระเป๋า</p>
    </div>
  );
}

function GoldGemIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2 3 9l9 13 9-13-9-7ZM6.4 9l5.6-4.35L17.6 9H6.4Z" />
    </svg>
  );
}

function GoldTicketIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V7Zm5 3a1 1 0 0 0 0 2h6a1 1 0 0 0 0-2H9Z" />
    </svg>
  );
}
