"use client";

import React from "react";
import Image from "next/image";
import { Heart, TrendingUp, UsersRound } from "lucide-react";
import type { InnerGame } from "@/data/providerGames";

function formatPlayers(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

export interface ProviderGameListCardProps {
  game: InnerGame;
  /** ชื่อค่ายใต้ชื่อเกมบนรูป (เช่น PG SOFT) */
  providerLabel?: string;
  favorite?: boolean;
  onToggleFavorite?: () => void;
  index?: number;
}

/**
 * การ์ดเกมในลิสต์ค่าย — โครงตาม lobby อ้างอิง: badge, หัวใจ, ชื่อบนรูป, สถิติมุมขวาล่าง, ชื่อใต้การ์ด
 * ใช้ใน GamingGamesView, GameLobbySection (drill), Search (ผ่าน wrapper)
 */
export function ProviderGameListCard({
  game,
  providerLabel,
  favorite = false,
  onToggleFavorite,
  index = 0,
}: ProviderGameListCardProps) {
  return (
    <article className="m-fade-up min-w-0" style={{ ["--i" as string]: Math.min(index, 12) }}>
      <div className="provider-game-list-card game-media-thumb group relative aspect-[142/188] w-full bg-[#161616] shadow-[0_4px_16px_rgba(0,0,0,0.45)]">
        <Image
          src={game.image}
          alt={game.title}
          fill
          sizes="(max-width: 767px) 33vw, 160px"
          className="object-cover transition duration-300 group-hover:scale-[1.04]"
        />

        {game.badge ? (
          <span
            className={`absolute left-1.5 top-1.5 z-10 rounded-md px-1.5 py-0.5 text-[9px] font-extrabold text-white shadow-sm ${
              game.badge === "ใหม่" ? "bg-[#16a943]" : "bg-[#ef1519]"
            }`}
          >
            {game.badge}
          </span>
        ) : null}

        <button
          type="button"
          aria-label={`เพิ่ม ${game.title} เป็นเกมโปรด`}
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

        {/* ชื่อเกม + ค่ายบนรูป */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] bg-gradient-to-t from-black/95 via-black/55 to-transparent px-2 pb-8 pt-14 text-center">
          <p className="line-clamp-2 text-[11px] font-black uppercase leading-tight tracking-wide text-white drop-shadow-sm sm:text-xs">
            {game.title}
          </p>
          {providerLabel ? (
            <p className="mt-0.5 truncate text-[8px] font-bold uppercase tracking-wider text-white/65 sm:text-[9px]">
              {providerLabel}
            </p>
          ) : null}
        </div>

        {/* สถิติผู้เล่น — pill มุมขวาล่าง */}
        <div
          className="absolute bottom-1.5 right-1.5 z-10 flex items-center gap-0.5 rounded-lg bg-black/75 px-1.5 py-0.5 text-[9px] font-bold backdrop-blur-[2px] sm:text-[10px]"
        >
          <UsersRound className="h-3 w-3 shrink-0 text-white/90" />
          <TrendingUp
            className={`h-3 w-3 shrink-0 ${
              game.trend === "up" ? "text-[#16cf81]" : "rotate-180 text-[#ff4444]"
            }`}
          />
          <span className={game.trend === "up" ? "text-[#19d98a]" : "text-[#ff4d4d]"}>
            {formatPlayers(game.players)}
          </span>
        </div>
      </div>

      <h3 className="mt-1.5 line-clamp-2 min-h-[2rem] text-center text-[11px] font-semibold leading-tight text-[#efefef] sm:text-[12px]">
        {game.title}
      </h3>
    </article>
  );
}
