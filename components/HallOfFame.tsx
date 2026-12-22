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

/** ตารางที่เลือกแสดงใน Top Performance */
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

      {/* Table Column Headers */}
      <div className="mt-1.5 grid grid-cols-12 gap-2 px-3 sm:px-4 py-1.5 text-[11px] sm:text-xs font-bold text-zinc-400 uppercase tracking-wider">
        <div className="col-span-4">Game</div>
        <div className="col-span-3">Player</div>
        <div className="col-span-3 hidden sm:block">Time</div>
        <div className="col-span-5 sm:col-span-2 text-right">{isLatestWinner ? "Payout" : "Multiple"}</div>
      </div>

      {/* Rows — min-height คงที่ กัน CLS ตอนสุ่มอัปเดต */}
      <div
        className="hof-table__rows mt-1 space-y-1"
        style={{ "--hof-row-count": HALL_OF_FAME_ROW_LIMIT } as React.CSSProperties}
      >
        {rows.length === 0 ? (
          <p className="rounded-full bg-[var(--bg-surface)] px-4 py-6 text-center text-sm text-zinc-500">{emptyLabel}</p>
        ) : (
          rows.map((row) => (
            <div
              key={row.id}
              className="hof-table__row group grid min-h-11 grid-cols-12 items-center gap-2 rounded-[var(--radius-card)] px-3 sm:px-4 py-1.5 transition-colors"
            >
              {/* Col 1: Game thumb + name */}
              <div className="col-span-4 flex items-center gap-2.5 min-w-0">
                <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full bg-[var(--bg-surface-2)]">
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
  const groupId = useId();
  const [active, setActive] = useState(0);
  const selected = TABLES[active];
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

      <div role="tablist" aria-label="Top Performance" className="inline-grid max-w-full grid-cols-2 gap-1 rounded-[var(--radius-control)] bg-[var(--bg-surface-2)] p-1">
        {TABLES.map((table, index) => (
          <button key={table.id} type="button" role="tab" id={groupId + table.id}
            aria-selected={active === index} aria-controls={groupId} tabIndex={active === index ? 0 : -1}
            className={`min-h-8 rounded-[var(--radius-control)] px-2 sm:px-4 text-xs font-bold ${
              active === index ? "[background:var(--primary-gradient)] text-[var(--primary-text)]" : "text-[var(--text-secondary)]"
            }`}
            onClick={() => setActive(index)}
            onKeyDown={event => {
              if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
              event.preventDefault();
              const next = event.key === "Home" ? 0 : event.key === "End" ? TABLES.length - 1
                : (index + (event.key === "ArrowLeft" ? -1 : 1) + TABLES.length) % TABLES.length;
              setActive(next);
              document.getElementById(groupId + TABLES[next].id)?.focus();
            }}>
            {table.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={groupId} aria-labelledby={groupId + selected.id} tabIndex={0}>
        <HallOfFameTable tab={selected.id} title={selected.label} rows={rowsByTab[selected.id]} emptyLabel={t("hallOfFame.empty")} />
      </div>
    </div>
  );
}
