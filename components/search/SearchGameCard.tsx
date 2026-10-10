"use client";

import React, { useState } from "react";
import type { ProviderGameItem } from "@/app/types/providers";
import { ProviderGameListCard } from "@/components/gaming/ProviderGameListCard";

interface SearchGameCardProps {
  game: ProviderGameItem;
  /** ชื่อค่ายแสดงใต้ชื่อเกม และส่งให้หน้าเล่น */
  providerLabel?: string;
  index?: number;
}

/** การ์ดเกมในหน้า /search — ใช้ layout เดียวกับลิสต์ในค่าย (กดแล้วเข้า /play/[id]) */
export function SearchGameCard({ game, providerLabel, index = 0 }: SearchGameCardProps) {
  const [liked, setLiked] = useState(false);

  return (
    <ProviderGameListCard
      game={game}
      providerLabel={providerLabel}
      favorite={liked}
      onToggleFavorite={() => setLiked((v) => !v)}
      index={index}
    />
  );
}
