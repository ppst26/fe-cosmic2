"use client";

import React from "react";
import { Users } from "lucide-react";
import { useWheel } from "@/app/hooks/api/member";
import { useT } from "@/lib/i18n/I18nProvider";

export function LuckyWheelLiveWinners() {
  const t = useT("rewards");
  /** shares the SWR cache with LuckyWheelPageContent; empty list until data arrives */
  const liveWinners = useWheel().data?.liveWinners ?? [];
  return (
    <section
      className="flex h-full min-h-0 flex-col rounded-2xl border border-white/[0.06] surface p-4 shadow-sm"
      aria-labelledby="wheel-live-title"
    >
      <header className="flex items-center justify-between pb-3.5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-500/20 text-purple-400">
            <Users className="h-4 w-4" />
          </span>
          <h2 id="wheel-live-title" className="text-sm font-extrabold text-white">
            {t("wheel.liveWinners.title")}
          </h2>
        </div>
        <div className="flex items-center gap-1.5 rounded-full border border-rose-500/40 bg-rose-500/10 px-2.5 py-0.5 text-xs font-bold text-rose-400">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-400 animate-pulse" />
          <span>LIVE</span>
        </div>
      </header>

      <div className="flex flex-1 flex-col gap-2 min-h-0">
        {liveWinners.map((entry) => (
          <div
            key={entry.id}
            className="flex items-center justify-between rounded-xl border border-white/[0.04] bg-[var(--bg-surface)] px-3.5 py-3 text-xs transition-colors hover:bg-[var(--bg-surface-2)]"
          >
            <div className="flex w-24 shrink-0 items-center gap-2">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-white/90">
                {entry.avatarLetter}
              </span>
              <span className="truncate font-bold text-white/90 text-xs sm:text-[13px]">
                {entry.maskedName}
              </span>
            </div>

            <div className="flex flex-1 items-center justify-center gap-1.5 font-bold text-white">
              <GemIcon className="h-3.5 w-3.5" />
              <span>
                {t("wheel.liveWinners.received")}{" "}
                <span className="text-purple-300">
                  {t("wheel.liveWinners.gemsAmount", { amount: entry.gemsAmount.toFixed(2) })}
                </span>
              </span>
            </div>

            <span className="w-20 shrink-0 text-right text-xs text-zinc-400 tabular-nums">
              {entry.timeLabel}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function GemIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="currentColor" aria-hidden="true">
      <path d="M8 2 13 7 10 14 6 14 3 7Z" />
    </svg>
  );
}
