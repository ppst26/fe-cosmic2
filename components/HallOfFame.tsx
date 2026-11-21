"use client";

import React, { useEffect, useState } from "react";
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

/** ชุดตาราง 2 คอลัมน์ (แสดงพร้อมกัน ไม่ต้องสลับแท็บ) */
const TABLES: { id: HallOfFameTabId; label: string }[] = [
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

/** ตารางหนึ่งชุด — หัวข้อ · หัวคอลัมน์ · แถวผู้ชนะ (ผลลัพธ์ต่างกันตามชุด: Payout / Multiple) */
function HallOfFameTable({
  tab,
  title,
  rows,
  emptyLabel,
}: {
  tab: HallOfFameTabId;
  title: string;
  rows: HallOfFameRow[];
  emptyLabel: string;
}) {
  const isLatestWinner = tab === "latest-winner";

  return (
    <section className="min-w-0" aria-label={title}>
      <h5 className="px-1 text-sm font-extrabold tracking-wide text-[color-mix(in_srgb,var(--t-active,color-mix(in_srgb,var(--primary-start)_45%,#fff))_72%,#fff)] sm:text-[15px]">
        {title}
      </h5>

      {/* Table Column Headers */}
      <div className="mt-1.5 grid grid-cols-12 gap-2 px-3 sm:px-4 py-1.5 text-[11px] sm:text-xs font-bold text-zinc-400 uppercase tracking-wider">
        <div className="col-span-4">Game</div>
        <div className="col-span-3">Player</div>
        <div className="col-span-3 hidden sm:block">Time</div>
        <div className="col-span-5 sm:col-span-2 text-right">{isLatestWinner ? "Payout" : "Multiple"}</div>
      </div>

      {/* Rows — min-height คงที่ กัน CLS ตอนสุ่มอัปเดต */}
      <div
        className="hof-table__rows mt-1 space-y-2 sm:space-y-2.5"
        style={{ "--hof-row-count": HALL_OF_FAME_ROW_LIMIT } as React.CSSProperties}
      >
        {rows.length === 0 ? (
          <p className="rounded-full bg-[var(--bg-surface)] px-4 py-6 text-center text-sm text-zinc-500">{emptyLabel}</p>
        ) : (
          rows.map((row) => (
            <div
              key={row.id}
              className="hof-table__row group grid min-h-11 grid-cols-12 items-center gap-2 rounded-full border-0 bg-[var(--bg-surface)] px-4 py-2.5 shadow-[0_4px_18px_rgba(0,0,0,0.35)] transition-colors duration-300 sm:min-h-[3.25rem] sm:px-5 sm:py-3 hover:bg-[var(--bg-surface-2)]"
            >
              {/* Col 1: Game thumb + name */}
              <div className="col-span-4 flex items-center gap-2.5 min-w-0">
                <span className="relative h-8 w-8 sm:h-9 sm:w-9 shrink-0 overflow-hidden rounded-full bg-[var(--bg-surface-2)]">
                  {row.coverSrc ? (
                    <Image src={row.coverSrc} alt="" fill sizes="40px" className="object-cover object-center" />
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
                <span className="block truncate text-[11px] text-zinc-400 tabular-nums">{row.wonAtLabel ?? "—"}</span>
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
                      row.winMultiple >= 100 ? "bg-amber-500/20 text-amber-300" : "bg-[var(--bg-surface-2)] text-zinc-400"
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
    </section>
  );
}

/** Hall of Fame (Top Performance) — 2 ชุดแสดงคู่กัน (Latest Winner · Top Win Multiple) · แถวใหม่สุ่มฝั่ง client */
export function HallOfFame({ datasets, className = "" }: HallOfFameProps) {
  const t = useT("home");

  /** เริ่มจาก datasets (เหมือนกันทั้ง SSR/client) แล้วสุ่มเพิ่มบนสุดทุก HALL_OF_FAME_TICK_MS */
  const [rowsByTab, setRowsByTab] = useState<Record<HallOfFameTabId, HallOfFameRow[]>>(() => ({
    "latest-winner": (datasets["latest-winner"] ?? []).slice(0, HALL_OF_FAME_ROW_LIMIT),
    "top-win-multiple": (datasets["top-win-multiple"] ?? []).slice(0, HALL_OF_FAME_ROW_LIMIT),
  }));

  useEffect(() => {
    /** แทนที่แถวสุ่ม 1 แถว — ไม่ prepend (ลดการขยับทั้งลิสต์) */
    const tick = () => {
      if (document.hidden) return;
      setRowsByTab((prev) => {
        const rotateTab = (tab: HallOfFameTabId): HallOfFameRow[] => {
          const rows = prev[tab];
          if (rows.length === 0) return rows;
          const index = Math.floor(Math.random() * rows.length);
          const next = rows.slice();
          next[index] = createHallOfFameRow(tab, rows[index]);
          return next;
        };
        return {
          "latest-winner": rotateTab("latest-winner"),
          "top-win-multiple": rotateTab("top-win-multiple"),
        };
      });
    };
    const id = setInterval(tick, HALL_OF_FAME_TICK_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={`w-full space-y-3 select-none ${className}`}>
      <div className="flex items-center gap-2 px-1">
        <Crown className="h-5 w-5 text-zinc-400" aria-hidden="true" />
        <h4 className="text-base sm:text-lg font-black text-white tracking-wide">Top Performance</h4>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
        {TABLES.map((table) => (
          <HallOfFameTable
            key={table.id}
            tab={table.id}
            title={table.label}
            rows={rowsByTab[table.id]}
            emptyLabel={t("hallOfFame.empty")}
          />
        ))}
      </div>
    </div>
  );
}
