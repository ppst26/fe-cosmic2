"use client";

import React from "react";
import type { ProviderGameItem } from "@/app/types/providers";
import { GamingGameCard } from "@/components/gaming/GamingGameCard";

export interface GamingProviderGamesPanelProps {
  games: ProviderGameItem[];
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
}: GamingProviderGamesPanelProps) {
  return (
    <div className="gaming-lobby-panel min-w-0 flex-1 p-2 sm:p-3">
      <div className="m-stagger grid grid-cols-3 gap-2 sm:grid-cols-3 sm:gap-2.5 lg:grid-cols-4 xl:grid-cols-5">
        {games.map((game, idx) => (
          <GamingGameCard
            key={game.id}
            game={game}
            providerLabel={providerLabel}
            favorite={favorites.has(game.id) || Boolean(game.isFavorite)}
            onToggleFavorite={() => onToggleFavorite(game.id)}
            index={idx}
          />
        ))}
      </div>
    </div>
  );
}
