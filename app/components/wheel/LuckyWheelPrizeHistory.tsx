"use client";

import React, { useMemo, useState } from "react";
import { Clock } from "lucide-react";
import { useWheel } from "@/app/hooks/api/member";
import type { WheelPrizeHistoryRow } from "@/app/types/reward";
import { useT } from "@/lib/i18n/I18nProvider";

interface LuckyWheelPrizeHistoryProps {
  extraRows?: WheelPrizeHistoryRow[];
}

export function LuckyWheelPrizeHistory({ extraRows = [] }: LuckyWheelPrizeHistoryProps) {
  const t = useT("rewards");
  /** shares the SWR cache with LuckyWheelPageContent */
  const wheel = useWheel().data;
  const [page, setPage] = useState(1);

  const prizeHistory = wheel?.prizeHistory;
  const historyPageSize = wheel?.historyPageSize ?? 1;
  const allRows = useMemo(() => [...extraRows, ...(prizeHistory ?? [])], [extraRows, prizeHistory]);
  const totalPages = Math.max(
    1,
    Math.min(wheel?.historyTotalPages ?? 1, Math.ceil(allRows.length / historyPageSize)),
  );
  const safePage = Math.min(page, totalPages);
  const sliceStart = (safePage - 1) * historyPageSize;
  const pageRows = allRows.slice(sliceStart, sliceStart + historyPageSize);

  return (
    <section
      className="flex h-full min-h-0 flex-col rounded-2xl border border-white/[0.06] surface p-4 shadow-sm"
      aria-labelledby="wheel-history-title"
    >
      <header className="flex items-center justify-between pb-3.5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-500/20 text-purple-400">
            <Clock className="h-4 w-4" />
          </span>
          <h2 id="wheel-history-title" className="text-sm font-extrabold text-white">
            {t("wheel.history.title")}
          </h2>
        </div>
      </header>

      <div className="flex flex-1 flex-col gap-2 min-h-0">
        {pageRows.map((row) => (
          <div
            key={row.id}
            className="flex items-center justify-between rounded-xl border border-white/[0.04] bg-[var(--bg-surface)] px-3.5 py-3 text-xs transition-colors hover:bg-[var(--bg-surface-2)]"
          >
            <span className="w-24 shrink-0 text-zinc-400 text-xs tabular-nums">{row.atLabel}</span>
            <div className="flex flex-1 items-center justify-center gap-1.5 font-bold text-white">
              <GemIcon className="h-3.5 w-3.5" />
              <span>{row.amount} {row.prizeName}</span>
            </div>
            <div className="flex w-20 shrink-0 items-center justify-end gap-1 text-zinc-400 text-xs">
              <GemIcon className="h-3 w-3 opacity-70" />
              <span>{row.method === "gems" ? t("wheel.history.usedGems") : t("wheel.history.usedTicket")}</span>
            </div>
          </div>
        ))}
      </div>

      <footer className="flex items-center justify-end gap-3 pt-3.5">
        <button
          type="button"
          className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-sm text-white/80 transition-all hover:bg-white/20 disabled:opacity-30 cursor-pointer border-0"
          aria-label={t("wheel.history.prevPage")}
          disabled={safePage <= 1}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
        >
          &lsaquo;
        </button>
        <span className="text-xs tabular-nums text-zinc-300 font-bold">
          {safePage} / {totalPages}
        </span>
        <button
          type="button"
          className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-sm text-white/80 transition-all hover:bg-white/20 disabled:opacity-30 cursor-pointer border-0"
          aria-label={t("wheel.history.nextPage")}
          disabled={safePage >= totalPages}
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        >
          &rsaquo;
        </button>
      </footer>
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
