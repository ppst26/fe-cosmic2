"use client";

import React from "react";
import Link from "@/lib/i18n/navigation";
import { Heart } from "lucide-react";
import { useT } from "@/lib/i18n/I18nProvider";
import { buildGamePlayHref } from "@/lib/gamePlayPaths";
import type { ProviderGameItem } from "@/app/types/providers";

export interface ProviderGameListCardProps {
  game: ProviderGameItem;
  /** ชื่อค่ายใต้ชื่อเกมบนการ์ด (เช่น PG SOFT) */
  providerLabel?: string;
  favorite?: boolean;
  onToggleFavorite?: () => void;
  index?: number;
}

/**
 * การ์ดเกมในลิสต์ค่าย — กดแล้วเข้าหน้าเล่น /play/[id] เหมือน glass (ProviderGameGrid)
 * โครงตาม lobby อ้างอิง: badge, หัวใจ, ชื่อบนการ์ด, ชื่อใต้การ์ด
 */
export function ProviderGameListCard({
  game,
  providerLabel,
  favorite = false,
  onToggleFavorite,
  index = 0,
}: ProviderGameListCardProps) {
  const t = useT("games");
  const href = buildGamePlayHref({ id: game.id, title: game.title, provider: providerLabel });

  return (
    <article className="m-fade-up min-w-0" style={{ ["--i" as string]: Math.min(index, 12) }}>
      <Link
        href={href}
        className="provider-game-list-card game-media-thumb group relative block aspect-[142/188] w-full bg-[#161616] shadow-[0_4px_16px_rgba(0,0,0,0.45)] no-underline"
        aria-label={game.title}
      >
        <div
          className={`absolute inset-0 bg-gradient-to-br ${game.bgGradient} transition duration-300 group-hover:scale-[1.04]`}
          aria-hidden="true"
        >
          <span
            className="absolute inset-0 flex items-center justify-center text-5xl font-black opacity-35"
            style={{ color: game.accentColor }}
          >
            {game.title.charAt(0).toUpperCase()}
          </span>
        </div>

        {game.badge ? (
          <span className="absolute left-1.5 top-1.5 z-10 rounded-md bg-[#ef1519] px-1.5 py-0.5 text-[9px] font-extrabold text-white shadow-sm">
            {game.badge}
          </span>
        ) : null}

        <button
          type="button"
          aria-label={favorite ? t("providerGames.favoriteRemove") : t("providerGames.favoriteAdd")}
          aria-pressed={favorite}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleFavorite?.();
          }}
          className="m-press absolute right-1.5 top-1.5 z-10 grid h-7 w-7 cursor-pointer place-items-center rounded-full border-0 bg-black/45 backdrop-blur-sm transition-colors hover:bg-black/65"
        >
          <Heart
            className={`h-3.5 w-3.5 transition-colors ${
              favorite ? "m-heart-pop fill-[#f9c93c] text-[#f9c93c]" : "text-white/85"
            }`}
          />
        </button>

        {/* ชื่อเกม + ค่ายบนการ์ด */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] bg-gradient-to-t from-black/95 via-black/55 to-transparent px-2 pb-3 pt-14 text-center">
          <p className="line-clamp-2 text-[11px] font-black uppercase leading-tight tracking-wide text-white drop-shadow-sm sm:text-xs">
            {game.title}
          </p>
          {providerLabel ? (
            <p className="mt-0.5 truncate text-[8px] font-bold uppercase tracking-wider text-white/65 sm:text-[9px]">
              {providerLabel}
            </p>
          ) : null}
        </div>
      </Link>

      <h3 className="mt-1.5 line-clamp-2 min-h-[2rem] text-center text-[11px] font-semibold leading-tight text-[#efefef] sm:text-[12px]">
        {game.title}
      </h3>
    </article>
  );
}
