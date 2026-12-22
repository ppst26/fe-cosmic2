"use client";

import React from "react";
import Image from "next/image";
import { HOT_JACKPOT_RECOMMEND_ITEMS, HOT_JACKPOT_RANDOM_POOL } from "@/app/data/hotJackpotRecommendData";
import Link from "@/lib/i18n/navigation";
import { Heart } from "lucide-react";
import { useT } from "@/lib/i18n/I18nProvider";
import { memberGameLink } from "@/lib/memberGameLink";
import { useRequireAuthAction } from "@/app/hooks/useRequireAuthAction";
import type { ProviderGameItem } from "@/app/types/providers";

const artwork = new Map<string,string>();
const coverKey = (provider: string, title: string) =>
  (provider + ":" + title).toLowerCase().replace(/[\s_-]/g, "");
for (const item of [...HOT_JACKPOT_RECOMMEND_ITEMS, ...HOT_JACKPOT_RANDOM_POOL]) {
  artwork.set(coverKey(item.provider, "gameTitle" in item ? item.gameTitle : item.title), item.coverSrc);
}
artwork.set(coverKey("PG Soft", "Mahjong Ways 2"), "/assets/game-mahjong2.png");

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
  const { requireAuth } = useRequireAuthAction();
  const cover = artwork.get(coverKey(providerLabel || game.providerId, game.title));
  const href = memberGameLink(game, providerLabel);

  return (
    <article className="m-fade-up min-w-0" style={{ ["--i" as string]: Math.min(index, 12) }}>
      <div className="relative">
      <Link
        prefetch={false}
        href={href}
        onClick={event => { if (!requireAuth()) event.preventDefault(); }}
        className="provider-game-list-card game-media-thumb group relative block aspect-square w-full bg-[var(--bg-surface)] shadow-[0_4px_16px_rgba(0,0,0,0.45)] no-underline"
        aria-label={game.title}
      >
        {cover ? <Image src={cover} alt="" fill sizes="(max-width: 767px) 32vw, 150px"
          className="object-cover transition-transform group-hover:scale-105"/> : <div
          className={`absolute inset-0 bg-gradient-to-br ${game.bgGradient} transition duration-300 group-hover:scale-[1.04]`}
          aria-hidden="true"
        >
          <span
            className="absolute inset-0 flex items-center justify-center text-5xl font-black opacity-35"
            style={{ color: game.accentColor }}
          >
            {game.title.charAt(0).toUpperCase()}
          </span>
        </div>}

        {game.badge ? (
          <span className="absolute left-1.5 top-1.5 z-10 rounded-md bg-[var(--destructive)] px-1.5 py-0.5 text-[9px] font-extrabold text-white shadow-sm">
            {game.badge}
          </span>
        ) : null}

      </Link>
        <button
          type="button"
          aria-label={(favorite ? t("providerGames.favoriteRemove") : t("providerGames.favoriteAdd")) + " " + game.title}
          aria-pressed={favorite}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleFavorite?.();
          }}
          className="m-press absolute right-1.5 top-1.5 z-10 grid h-7 w-7 cursor-pointer place-items-center rounded-full border-0 bg-black/45 transition-colors hover:bg-black/65"
        >
          <Heart
            className={`h-3.5 w-3.5 transition-colors ${
              favorite ? "m-heart-pop fill-[#f044ae] text-[#f044ae]" : "text-white/85"
            }`}
          />
        </button>
      </div>

      <h3 className="mt-1.5 line-clamp-2 min-h-[2rem] text-center text-[11px] font-semibold leading-tight text-[var(--text-primary)] sm:text-[12px]">
        {game.title}
      </h3>
    </article>
  );
}
