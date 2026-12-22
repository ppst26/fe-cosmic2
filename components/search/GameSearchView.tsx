"use client";

import { useRequireAuthAction } from "@/app/hooks/useRequireAuthAction";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link, { usePathname, useLocale } from "@/lib/i18n/navigation";
import { Search, X } from "lucide-react";
import { useT } from "@/lib/i18n/I18nProvider";
import { useProviderSearch, useMemberGameSearch } from "@/app/hooks/api/featureProviders";
import { SearchGameCard } from "./SearchGameCard";

const MIN_QUERY_LENGTH = 3;
/** หน่วงคำค้นก่อนยิง API (ms) — ไม่ยิงทุกตัวอักษรที่พิมพ์ */
const SEARCH_DEBOUNCE_MS = 250;

export function GameSearchView() {
  const { requireAuth } = useRequireAuthAction();
  const t = useT("home");
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // sync คำค้นหาลง URL (?q=) โดยไม่ navigate
  useEffect(() => {
    const url = new URL(window.location.href);
    if (query) url.searchParams.set("q", query);
    else url.searchParams.delete("q");
    window.history.replaceState(null, "", url);
  }, [query, pathname]);

  const trimmed = query.trim();
  const isSearching = trimmed.length >= MIN_QUERY_LENGTH;

  // คำค้นที่ส่งไป API — หน่วงตอนพิมพ์ · สั้นกว่า 3 ตัวอักษรส่งว่าง (ได้เกมแนะนำ)
  const [debouncedTerm, setDebouncedTerm] = useState(isSearching ? trimmed : "");
  useEffect(() => {
    const next = isSearching ? trimmed : "";
    if (!next) return;
    const timer = window.setTimeout(() => setDebouncedTerm(next), SEARCH_DEBOUNCE_MS);
    return () => window.clearTimeout(timer);
  }, [isSearching, trimmed]);

  const en = useLocale() === "en";
  const providers = useProviderSearch(isSearching ? debouncedTerm : "");
  const searchApi = useMemberGameSearch(isSearching ? debouncedTerm : "");
  const [page, setPage] = useState({ term: "", limit: 48 });
  const limit = page.term === debouncedTerm ? page.limit : 48;
  const results = useMemo(() => searchApi.data?.items ?? [], [searchApi.data]);

  return (
    <div className="mx-auto w-full max-w-[1146px]">
      <form role="search" aria-label={t("search.formAriaLabel")} onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="game-search-page-input" className="sr-only">
          {t("search.label")}
        </label>
        <div className="control-outline control-outline--field flex h-10 items-center gap-2.5 rounded-xl px-3 transition-[border-color,box-shadow,transform] duration-150">
          <Search className="h-5 w-5 shrink-0 text-zinc-400" strokeWidth={2} aria-hidden="true" />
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
            className="h-full w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-400 [&::-webkit-search-cancel-button]:hidden"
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
            ? (en ? results.length + " games · " + providers.length + " providers" : "พบ " + results.length + " เกม · " + providers.length + " ค่าย")
            : en ? "Enter at least 3 characters to search" : "พิมพ์อย่างน้อย 3 ตัวอักษรเพื่อค้นหา"}
        </p>
      </form>

      {providers.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {providers.map(item => <Link key={item.href} href={item.href} prefetch={false} onClick={e => { if (item.href.startsWith("/play/") && !requireAuth()) e.preventDefault(); }} className="rounded-[var(--radius-control)] bg-[var(--bg-surface-2)] px-3 py-2 text-sm">
            {item.title} · {item.category}
          </Link>)}
        </div>
      )}
      {results.length > 0 ? (
        <div className="mt-5 grid grid-cols-3 gap-x-2.5 gap-y-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 sm:gap-x-3">
          {results.slice(0, limit).map(({ game, provider }, i) => (
            <SearchGameCard key={game.providerId + ":" + game.id} game={game} providerLabel={provider} index={i} />
          ))}
          {limit < results.length && <button className="button-dark-purple col-span-full h-11"
            onClick={() => setPage({term: debouncedTerm, limit: limit+48})}>
            {en ? "Load more" : "ดูเพิ่มเติม"}
          </button>}
        </div>
      ) : providers.length || searchApi.status === "loading" || !isSearching ? null : (
        <div className="m-fade mt-10 grid place-items-center rounded-3xl bg-[var(--surface-2)] px-6 py-14 text-center">
          <Search className="mb-3 h-10 w-10 text-zinc-600" aria-hidden="true" />
          <p className="text-sm font-bold text-white">{en ? "No games found for" : "ไม่พบเกมที่ตรงกับ"} “{trimmed}”</p>
          <p className="mt-1 text-xs text-zinc-400">{en ? "Try another game or provider name" : "ลองค้นหาด้วยชื่อเกมหรือชื่อค่ายเกมอื่น"}</p>
        </div>
      )}
    </div>
  );
}
