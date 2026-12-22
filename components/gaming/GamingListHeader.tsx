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
    <div className="gaming-list-bar flex min-w-0 items-center gap-2 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] p-1 mb-1">
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <Link href={backHref} className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--bg-surface-2)] hover:text-[var(--accent-primary)] sm:size-10" aria-label={backLabel}>
          <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
        </Link>
        <div className="flex min-w-0 items-baseline gap-1.5">
          <h2 className="m-0 truncate text-sm font-bold text-[var(--text-primary)] sm:text-lg" title={title}>
            {title}
          </h2>
          <span className="shrink-0 whitespace-nowrap text-[11px] leading-tight text-[var(--text-muted)] sm:text-xs">{countLabel}</span>
        </div>
      </div>

      <form
        role="search"
        onSubmit={(e) => e.preventDefault()}
        className="flex h-9 w-[38%] max-w-80 shrink-0 items-center gap-1.5 rounded-full bg-[color-mix(in_srgb,var(--text-primary)_12%,var(--bg-surface))] px-2.5 focus-within:ring-2 focus-within:ring-[var(--focus-ring)] sm:h-10 sm:px-4"
      >
        <Search className="size-4 shrink-0 text-[var(--text-muted)]" aria-hidden />
        <input
          type="search"
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchPlaceholder}
          aria-label={searchPlaceholder}
          autoComplete="off"
          spellCheck={false}
          className="h-full min-w-0 flex-1 text-ellipsis border-0 bg-transparent text-xs sm:text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)]"
        />
        {searchValue ? (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            aria-label="clear"
            className="shrink-0 cursor-pointer rounded-full border-0 bg-transparent p-0.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden />
          </button>
        ) : null}
      </form>
    </div>
  );
}
