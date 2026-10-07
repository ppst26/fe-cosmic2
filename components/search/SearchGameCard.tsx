"use client";

import React, { useState } from "react";
import type { InnerGame } from "@/data/providerGames";
import { ProviderGameListCard } from "@/components/gaming/ProviderGameListCard";

interface SearchGameCardProps {
  game: InnerGame;
  index?: number;
}

/** การ์ดเกมในหน้า /search — ใช้ layout เดียวกับลิสต์ในค่าย */
export function SearchGameCard({ game, index = 0 }: SearchGameCardProps) {
  const [liked, setLiked] = useState(false);

  return (
    <ProviderGameListCard
      game={game}
      favorite={liked}
      onToggleFavorite={() => setLiked((v) => !v)}
      index={index}
    />
  );
}
