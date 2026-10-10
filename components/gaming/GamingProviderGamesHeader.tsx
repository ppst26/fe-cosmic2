"use client";

import React from "react";
import Link from "@/lib/i18n/navigation";
import { Heart, Search } from "lucide-react";
import { useT } from "@/lib/i18n/I18nProvider";

export interface GamingProviderGamesHeaderProps {
  providerTitle: string;
  favoritesOnly: boolean;
  onToggleFavoritesOnly: () => void;
}

/** การ์ดหัวข้อค่ายเกม — ชื่อทอง + ปุ่มค้นหา/โปรด (แยกจากกล่องลิสต์เกม) */
export function GamingProviderGamesHeader({
  providerTitle,
  favoritesOnly,
  onToggleFavoritesOnly,
}: GamingProviderGamesHeaderProps) {
  const t = useT("games");
  const homeT = useT("home");
  return (
    <div
      className="gaming-lobby-panel flex items-center justify-between gap-2 px-2.5 py-2.5 sm:px-3 sm:py-3"
    >
      <h1 className="min-w-0 truncate text-sm font-black uppercase tracking-wide text-[var(--accent-primary)] sm:text-base">
        {providerTitle}
      </h1>
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <Link
          href="/search"
          className="grid h-8 w-8 place-items-center rounded-lg border border-white/[0.06] bg-[var(--surface-1)] text-zinc-400 transition-colors hover:border-[var(--border-gold-soft)] hover:text-[var(--accent-primary)] sm:h-9 sm:w-9 sm:rounded-xl"
          aria-label={homeT("search.label")}
        >
          <Search className="h-4 w-4" strokeWidth={2.2} />
        </Link>
        <button
          type="button"
          onClick={onToggleFavoritesOnly}
          className={`grid h-8 w-8 place-items-center rounded-lg border transition-colors sm:h-9 sm:w-9 sm:rounded-xl ${
            favoritesOnly
              ? "border-[var(--border-gold-soft)] bg-[color-mix(in_srgb,var(--accent-primary)_18%,var(--surface-2))] text-[var(--accent-primary)]"
              : "border-white/[0.06] bg-[var(--surface-1)] text-zinc-400 hover:border-[var(--border-gold-soft)] hover:text-[var(--accent-primary)]"
          }`}
          aria-label={t("providerGames.favoriteAdd")}
          aria-pressed={favoritesOnly}
        >
          <Heart className={`h-4 w-4 ${favoritesOnly ? "fill-current" : ""}`} strokeWidth={2.2} />
        </button>
      </div>
    </div>
  );
}
