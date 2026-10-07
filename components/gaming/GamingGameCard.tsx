"use client";

import React from "react";
import type { InnerGame } from "@/data/providerGames";
import { ProviderGameListCard } from "@/components/gaming/ProviderGameListCard";

interface GamingGameCardProps {
  game: InnerGame;
  providerLabel?: string;
  favorite: boolean;
  onToggleFavorite: () => void;
  index?: number;
}

export function GamingGameCard({
  game,
  providerLabel,
  favorite,
  onToggleFavorite,
  index,
}: GamingGameCardProps) {
  return (
    <ProviderGameListCard
      game={game}
      providerLabel={providerLabel}
      favorite={favorite}
      onToggleFavorite={onToggleFavorite}
      index={index}
    />
  );
}
