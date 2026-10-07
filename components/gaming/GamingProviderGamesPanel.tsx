"use client";

import React from "react";
import type { InnerGame } from "@/data/providerGames";
import { GamingGameCard } from "@/components/gaming/GamingGameCard";

export interface GamingProviderGamesPanelProps {
  games: InnerGame[];
  providerLabel: string;
  favorites: Set<string>;
  onToggleFavorite: (gameId: string) => void;
  favoritesFilterActive?: boolean;
}

/** กล่องลิสต์เกมในค่าย — จำนวนเกม + กริดการ์ด (แยกจากหัวข้อค่าย) */
export function GamingProviderGamesPanel({
  games,
  providerLabel,
  favorites,
  onToggleFavorite,
  favoritesFilterActive = false,
}: GamingProviderGamesPanelProps) {
  return (
    <div className="gaming-lobby-panel min-w-0 flex-1 p-2 sm:p-3">
      <p className="mb-2 px-0.5 text-[11px] text-zinc-500 sm:text-xs">
        {games.length} เกม
        {favoritesFilterActive && games.length === 0
          ? " — กดหัวใจที่การ์ดเกมเพื่อบันทึกโปรด"
          : ""}
      </p>

      <div className="grid grid-cols-3 gap-2 sm:grid-cols-3 sm:gap-2.5 lg:grid-cols-4 xl:grid-cols-5">
        {games.map((game, idx) => (
          <GamingGameCard
            key={game.id}
            game={game}
            providerLabel={providerLabel}
            favorite={favorites.has(game.id) || Boolean(game.favorite)}
            onToggleFavorite={() => onToggleFavorite(game.id)}
            index={idx}
          />
        ))}
      </div>
    </div>
  );
}
