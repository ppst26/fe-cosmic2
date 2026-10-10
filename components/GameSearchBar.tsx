"use client";

import React, { useState } from "react";
import { Search, X } from "lucide-react";
import { useT } from "@/lib/i18n/I18nProvider";

interface GameSearchBarProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
  className?: string;
}

/**
 * GameSearchBar — ช่องค้นหาเกม (outline ม่วงเดียวกับปุ่มรอง)
 */
export function GameSearchBar({
  placeholder,
  onSearch,
  className = "",
}: GameSearchBarProps) {
  const t = useT("home");
  const [query, setQuery] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    onSearch?.(val);
  };

  const handleClear = () => {
    setQuery("");
    onSearch?.("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(query);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`w-full ${className}`}
      role="search"
      aria-label={t("search.formAriaLabel")}
    >
      <div
        className="control-outline control-outline--field relative flex h-11 w-full items-center rounded-xl px-3 transition-[border-color,box-shadow,transform] duration-150"
      >
        <label htmlFor="game-search-input" className="sr-only">
          {t("search.label")}
        </label>

        <span className="mr-2 shrink-0 text-icon-accent" aria-hidden="true">
          <Search className="h-[1.125rem] w-[1.125rem]" strokeWidth={2.2} />
        </span>

        <input
          id="game-search-input"
          type="search"
          value={query}
          onChange={handleChange}
          placeholder={placeholder ?? t("categoryProviders.searchPlaceholder.default")}
          className="h-full min-w-0 flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-zinc-500 outline-none sm:text-[15px]"
          autoComplete="off"
          spellCheck="false"
        />

        {query.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className="ml-1 rounded-full p-1 text-zinc-500 transition-colors hover:bg-white/10 hover:text-white"
            aria-label={t("search.clear")}
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </form>
  );
}
