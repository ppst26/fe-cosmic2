"use client";

import React, { useEffect, useId, useState } from "react";
import { Crown } from "lucide-react";
import Image from "next/image";
import { useT } from "@/lib/i18n/I18nProvider";
import type { HallOfFameRow, HallOfFameTabId } from "@/app/types/lobby";
import { createHallOfFameRow } from "@/app/data/hallOfFameGenerator";
import { HALL_OF_FAME_ROW_LIMIT, HALL_OF_FAME_TICK_MS } from "@/lib/uiConstants";

interface HallOfFameProps {
  /** ข้อมูลรอบแรกจาก lobby API (fetchHallOfFame) */
  datasets: Record<HallOfFameTabId, HallOfFameRow[]>;
  className?: string;
}

const TAB_LABELS: { id: HallOfFameTabId; label: string }[] = [
  { id: "latest-winner", label: "Latest Winner" },
  { id: "top-win-multiple", label: "Top Win Multiple" },
];

const payoutFormatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** จัดรูปแบบยอดชนะ THB (+80,060.00฿) */
function formatPayoutThb(amount: number): string {
  return `+${payoutFormatter.format(amount)}฿`;
}

/** Hall of Fame (Top Performance) — 2 แท็บ ข้อมูลและการอัปเดตแถวใหม่ตาม glass */
export function HallOfFame({ datasets, className = "" }: HallOfFameProps) {
  const t = useT("home");
  const panelId = useId();
  const [activeTab, setActiveTab] = useState<HallOfFameTabId>("latest-winner");
  const isLatestWinner = activeTab === "latest-winner";

  /** เริ่มจาก datasets (เหมือนกันทั้ง SSR/client) แล้วสุ่มเพิ่มบนสุดทุก HALL_OF_FAME_TICK_MS */
  const [rowsByTab, setRowsByTab] = useState<Record<HallOfFameTabId, HallOfFameRow[]>>(() => ({
    "latest-winner": (datasets["latest-winner"] ?? []).slice(0, HALL_OF_FAME_ROW_LIMIT),
    "top-win-multiple": (datasets["top-win-multiple"] ?? []).slice(0, HALL_OF_FAME_ROW_LIMIT),
  }));
  const rows = rowsByTab[activeTab];

  useEffect(() => {
    const tick = () => {
      if (document.hidden) return;
      setRowsByTab((prev) => ({
        "latest-winner": [
          createHallOfFameRow("latest-winner", prev["latest-winner"][0]),
          ...prev["latest-winner"],
        ].slice(0, HALL_OF_FAME_ROW_LIMIT),
        "top-win-multiple": [
          createHallOfFameRow("top-win-multiple", prev["top-win-multiple"][0]),
          ...prev["top-win-multiple"],
        ].slice(0, HALL_OF_FAME_ROW_LIMIT),
      }));
    };
    const id = setInterval(tick, HALL_OF_FAME_TICK_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={`w-full space-y-3 select-none ${className}`}>
      {/* Header + tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2">
          <Crown className="h-5 w-5 text-zinc-400" aria-hidden="true" />
          <h4 className="text-base sm:text-lg font-black text-white tracking-wide">
            Top Performance
          </h4>
        </div>

        <div
          className="inline-flex max-w-full flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label={t("hallOfFame.tabsAriaLabel")}
        >
          {TAB_LABELS.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`${panelId}-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`${panelId}-panel`}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-8 whitespace-nowrap cursor-pointer font-semibold transition-all ${
                  selected
                    ? "gold-tab gold-tab--compact"
                    : "px-4 py-1.5 rounded-full border-0 text-xs sm:text-sm bg-[var(--surface-2)] lobby-tab-inactive hover:bg-[var(--surface-3)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        id={`${panelId}-panel`}
        role="tabpanel"
        aria-labelledby={`${panelId}-tab-${activeTab}`}
        className="w-full pt-1"
      >
        {/* Table Column Headers */}
        <div className="grid grid-cols-12 gap-2 px-3 sm:px-4 py-1.5 text-[11px] sm:text-xs font-bold text-zinc-400 uppercase tracking-wider">
          <div className="col-span-4">Game</div>
          <div className="col-span-3">Player</div>
          <div className="col-span-3 hidden sm:block">Time</div>
          <div className="col-span-5 sm:col-span-2 text-right">
            {isLatestWinner ? "Payout" : "Multiple"}
          </div>
        </div>

        {/* Rows */}
        <div className="space-y-2 sm:space-y-2.5 mt-1">
          {rows.length === 0 ? (
            <p className="rounded-full bg-[var(--bg-surface)] px-4 py-6 text-center text-sm text-zinc-500">
              {t("hallOfFame.empty")}
            </p>
          ) : (
            rows.map((row) => (
              <div
                key={row.id}
                className="group grid grid-cols-12 items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-2)] border-0 transition-all duration-300 transform hover:-translate-y-0.5 shadow-[0_4px_18px_rgba(0,0,0,0.35)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
              >
                {/* Col 1: Game thumb + name */}
                <div className="col-span-4 flex items-center gap-2.5 min-w-0">
                  <span className="relative h-8 w-8 sm:h-9 sm:w-9 shrink-0 overflow-hidden rounded-full bg-[var(--bg-surface-2)]">
                    {row.coverSrc ? (
                      <Image
                        src={row.coverSrc}
                        alt=""
                        fill
                        sizes="40px"
                        className="object-cover object-center"
                      />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center text-sm font-black text-zinc-400">
                        {row.gameName.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </span>
                  <span className="text-xs sm:text-[13px] font-extrabold text-white truncate group-hover:text-zinc-400 transition-colors">
                    {row.gameName}
                  </span>
                </div>

                {/* Col 2: Player */}
                <div className="col-span-3 min-w-0 pr-1">
                  <span className="block text-xs sm:text-[13px] font-bold text-white/95 truncate tabular-nums">
                    {row.playerMasked}
                  </span>
                </div>

                {/* Col 3: Time */}
                <div className="col-span-3 hidden sm:block min-w-0">
                  <span className="block truncate text-[11px] text-zinc-400 tabular-nums">
                    {row.wonAtLabel ?? "—"}
                  </span>
                </div>

                {/* Col 4: Value */}
                <div className="col-span-5 sm:col-span-2 flex items-center justify-end text-right min-w-0">
                  {isLatestWinner && row.payout != null ? (
                    <span className="text-xs sm:text-sm font-black text-emerald-400 font-mono tracking-tight truncate">
                      {formatPayoutThb(row.payout)}
                    </span>
                  ) : null}
                  {!isLatestWinner && row.winMultiple != null ? (
                    <span
                      className={`inline-block px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-black shadow-none ${
                        row.winMultiple >= 100
                          ? "bg-amber-500/20 text-amber-300"
                          : "bg-[var(--bg-surface-2)] text-zinc-400"
                      }`}
                    >
                      x{row.winMultiple}
                    </span>
                  ) : null}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
