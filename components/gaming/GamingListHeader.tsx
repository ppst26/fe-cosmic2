"use client";

import React from "react";
import Link from "@/lib/i18n/navigation";
import { ArrowLeft, Search, X } from "lucide-react";

export interface GamingListHeaderProps {
  title: string;
  /** เช่น "(14 ค่ายเกม)" */
  countLabel: string;
  backHref: string;
  backLabel: string;
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder: string;
}

/**
 * แถวหัวรายการค่าย/เกม (เหมือน glass): [ปุ่มกลับวงกลม · ชื่อ (จำนวน)] ชิดซ้าย · ช่องค้นหาชิดขวา
 * มือถือมีเมนูหมวดข้างซ้ายกินความกว้าง → ชื่อ/จำนวนเรียงสองบรรทัด + ช่องค้นหากะทัดรัด (กว้างขึ้นเมื่อจอใหญ่)
 */
export function GamingListHeader({
  title,
  countLabel,
  backHref,
  backLabel,
  searchValue,
  onSearchChange,
  searchPlaceholder,
}: GamingListHeaderProps) {
  return (
    <div className="flex min-w-0 items-center justify-between gap-2 py-1 sm:gap-3">
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <Link href={backHref} className="cosmic-back-btn !h-8 !w-8 sm:!h-9 sm:!w-9" aria-label={backLabel}>
          <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
        </Link>
        <div className="flex min-w-0 flex-col sm:flex-row sm:items-baseline sm:gap-1.5">
          <h2 className="m-0 line-clamp-2 break-words text-sm font-medium leading-tight text-[var(--text-primary)] sm:text-lg">
            {title}
          </h2>
          <span className="whitespace-nowrap text-[11px] leading-tight text-[var(--text-muted)] sm:text-xs">{countLabel}</span>
        </div>
      </div>

      <form
        role="search"
        onSubmit={(e) => e.preventDefault()}
        className="flex h-9 w-[9.25rem] shrink-0 items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[var(--surface-1)] px-2.5 focus-within:border-[var(--border-gold-soft)] sm:w-48 lg:w-72"
      >
        <Search className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" aria-hidden />
        <input
          type="text"
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchPlaceholder}
          aria-label={searchPlaceholder}
          autoComplete="off"
          spellCheck={false}
          className="h-full min-w-0 flex-1 border-0 bg-transparent text-xs text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)]"
        />
        {searchValue ? (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            aria-label="clear"
            className="shrink-0 cursor-pointer rounded-full border-0 bg-transparent p-0.5 text-[var(--text-muted)] hover:text-white"
          >
            <X className="h-3.5 w-3.5" aria-hidden />
          </button>
        ) : null}
      </form>
    </div>
  );
}
