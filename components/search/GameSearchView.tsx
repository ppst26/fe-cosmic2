"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { usePathname } from "@/lib/i18n/navigation";
import { Search, X } from "lucide-react";
import { useT } from "@/lib/i18n/I18nProvider";
import { getGamesByProvider } from "@/app/data/providerGamesData";
import { GAMING_CATEGORIES } from "@/lib/gamingCategories";
import { listProvidersForCategory } from "@/lib/gamingProviders";
import { resolveCategoryProviderId } from "@/lib/categoryProviderPaths";
import type { ProviderGameItem } from "@/app/types/providers";
import { SearchGameCard } from "./SearchGameCard";

const MIN_QUERY_LENGTH = 3;
const DEFAULT_COUNT = 12;

interface IndexedGame {
  game: ProviderGameItem;
  provider: string;
}

/** รวมเกมจากค่ายสล็อต/ยิงปลา/เกมไพ่ (ข้อมูลชุดเดียวกับ glass) แล้วตัดซ้ำตามชื่อเกม */
function buildGameIndex(): IndexedGame[] {
  const seen = new Set<string>();
  const out: IndexedGame[] = [];
  const categories = [GAMING_CATEGORIES.slot, GAMING_CATEGORIES.fish, GAMING_CATEGORIES.card];
  for (const meta of categories) {
    for (const provider of listProvidersForCategory(meta)) {
      const providerId =
        meta.id === "fish"
          ? resolveCategoryProviderId("fishing", provider.key)
          : meta.id === "card"
            ? resolveCategoryProviderId("cards", provider.key)
            : provider.key;
      for (const game of getGamesByProvider(providerId)) {
        const key = game.title.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        out.push({ game, provider: provider.title });
      }
    }
  }
  return out;
}

export function GameSearchView() {
  const t = useT("home");
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const inputRef = useRef<HTMLInputElement>(null);

  const index = useMemo(buildGameIndex, []);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // sync คำค้นหาลง URL (?q=) โดยไม่ navigate
  useEffect(() => {
    const url = query ? `${pathname}?q=${encodeURIComponent(query)}` : pathname;
    window.history.replaceState(null, "", url);
  }, [query, pathname]);

  const trimmed = query.trim();
  const isSearching = trimmed.length >= MIN_QUERY_LENGTH;

  const results = useMemo(() => {
    if (!isSearching) {
      return index.filter(({ game }) => Boolean(game.badge)).slice(0, DEFAULT_COUNT);
    }
    const q = trimmed.toLowerCase();
    return index
      .filter(
        ({ game, provider }) =>
          game.title.toLowerCase().includes(q) || provider.toLowerCase().includes(q),
      );
  }, [index, isSearching, trimmed]);

  return (
    <div className="mx-auto w-full max-w-[720px]">
      <form role="search" aria-label={t("search.formAriaLabel")} onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="game-search-page-input" className="sr-only">
          {t("search.label")}
        </label>
        <div className="control-outline control-outline--field flex h-14 items-center gap-3 rounded-2xl px-4 transition-[border-color,box-shadow,transform] duration-150">
          <Search className="h-6 w-6 shrink-0 text-zinc-400" strokeWidth={2} aria-hidden="true" />
          <input
            ref={inputRef}
            id="game-search-page-input"
            type="search"
            enterKeyHint="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("categoryProviders.searchPlaceholder.default")}
            autoComplete="off"
            spellCheck={false}
            className="h-full w-full bg-transparent text-base text-white outline-none placeholder:text-zinc-400 [&::-webkit-search-cancel-button]:hidden"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              aria-label={t("search.clear")}
              className="m-press grid h-7 w-7 shrink-0 cursor-pointer place-items-center rounded-full border-0 bg-white/10 text-zinc-300 transition-colors hover:bg-white/20 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <p className="mt-3 text-xs font-medium text-zinc-400" aria-live="polite">
          {isSearching
            ? `พบ ${results.length.toLocaleString("en-US")} เกม`
            : "พิมพ์อย่างน้อย 3 ตัวอักษรเพื่อค้นหา"}
        </p>
      </form>

      {results.length > 0 ? (
        <div className="mt-5 grid grid-cols-3 gap-x-2.5 gap-y-4 sm:gap-x-3">
          {results.map(({ game, provider }, i) => (
            <SearchGameCard key={game.id} game={game} providerLabel={provider} index={i} />
          ))}
        </div>
      ) : (
        <div className="m-fade mt-10 grid place-items-center rounded-3xl bg-[var(--surface-2)] px-6 py-14 text-center">
          <Search className="mb-3 h-10 w-10 text-zinc-600" aria-hidden="true" />
          <p className="text-sm font-bold text-white">ไม่พบเกมที่ตรงกับ “{trimmed}”</p>
          <p className="mt-1 text-xs text-zinc-400">ลองค้นหาด้วยชื่อเกมหรือชื่อค่ายเกมอื่น</p>
        </div>
      )}
    </div>
  );
}
