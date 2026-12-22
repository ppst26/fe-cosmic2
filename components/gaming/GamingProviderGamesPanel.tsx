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
    <div className="min-w-0 flex-1">
      <div className="m-stagger grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 xl:gap-3">
        {games.map((game, idx) => (
          <GamingGameCard
            key={game.id}
            game={game}
            providerLabel={providerLabel}
            favorite={favorites.has(game.id)}
            onToggleFavorite={() => onToggleFavorite(game.id)}
            index={idx}
          />
        ))}
      </div>
    </div>
  );
}
