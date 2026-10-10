"use client";

import React from "react";
import type { ProviderGameItem } from "@/app/types/providers";
import { ProviderGameListCard } from "@/components/gaming/ProviderGameListCard";

interface GamingGameCardProps {
  game: ProviderGameItem;
  providerLabel?: string;
  favorite: boolean;
  onToggleFavorite: () => void;
  index?: number;
}

/** การ์ดเกมในค่าย — กดเข้า /play/[id] (buildGamePlayHref ใน ProviderGameListCard) */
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
