"use client";

import { favoriteScope } from "@/lib/memberGameLink";
import { useFavorites } from "@/app/hooks/api/favorites";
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
  const { selected, toggle } = useFavorites(favoriteScope(game));

  return (
    <ProviderGameListCard
      game={game}
      providerLabel={providerLabel}
      favorite={selected(game.id,game.isFavorite)}
      onToggleFavorite={() => toggle(game.id,game.isFavorite)}
      index={index}
    />
  );
}
