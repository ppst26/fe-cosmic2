"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Heart, TrendingUp, UsersRound } from "lucide-react";
import type { InnerGame } from "@/data/providerGames";

interface SearchGameCardProps {
  game: InnerGame;
  index?: number;
}

function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

/**
 * การ์ดเกมในหน้า /search — รูปโค้ง, หัวใจ, ผู้เล่น+เทรนด์ มุมขวาล่าง, ชื่อใต้รูป
 */
export function SearchGameCard({ game, index = 0 }: SearchGameCardProps) {
  const [liked, setLiked] = useState(false);

  return (
    <article className="m-fade-up min-w-0" style={{ ["--i" as string]: Math.min(index, 8) }}>
      <div className="group relative aspect-[142/188] overflow-hidden rounded-2xl bg-[var(--surface-2)] shadow-[0_4px_16px_rgba(0,0,0,0.4)]">
        <Image
          src={game.image}
          alt={game.title}
          fill
          sizes="(max-width: 767px) 33vw, 200px"
          className="object-cover transition duration-300 group-hover:scale-[1.04]"
        />

        {game.badge && (
          <span
            className={`absolute left-1.5 top-1.5 z-10 rounded-full px-2 py-0.5 text-[9px] font-extrabold text-white shadow-sm ${
              game.badge === "ใหม่" ? "bg-[#16a943]" : "bg-[#ef1519]"
            }`}
          >
            {game.badge}
          </span>
        )}

        <button
          type="button"
          aria-label={`เพิ่ม ${game.title} เป็นเกมโปรด`}
          aria-pressed={liked}
          onClick={() => setLiked((v) => !v)}
          className="m-press absolute right-1.5 top-1.5 z-10 grid h-8 w-8 cursor-pointer place-items-center rounded-full border-0 bg-black/45 backdrop-blur-sm transition-colors hover:bg-black/70"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              liked ? "m-heart-pop fill-[#f9c93c] text-[#f9c93c]" : "text-white/80"
            }`}
          />
        </button>

        <div className="absolute bottom-1.5 right-1.5 z-10 flex items-center gap-1 rounded-lg bg-black/70 px-1.5 py-0.5 text-[10px] font-bold backdrop-blur-sm">
          <UsersRound className="h-3 w-3 text-white/90" />
          <TrendingUp
            className={`h-3 w-3 ${
              game.trend === "up" ? "text-[#16cf81]" : "rotate-180 text-[#ff4444]"
            }`}
          />
          <span className={game.trend === "up" ? "text-[#19d98a]" : "text-[#ff4d4d]"}>
            {formatNumber(game.players)}
          </span>
        </div>
      </div>

      <h3 className="mt-2 line-clamp-2 min-h-[2.1rem] text-center text-[12px] font-semibold leading-[1.05rem] text-[#efefef]">
        {game.title}
      </h3>
    </article>
  );
}
