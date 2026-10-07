"use client";

import React, { useMemo, useState } from "react";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { GamingProviderSidebar } from "@/components/gaming/GamingProviderSidebar";
import { GamingProviderGamesHeader } from "@/components/gaming/GamingProviderGamesHeader";
import { GamingProviderGamesPanel } from "@/components/gaming/GamingProviderGamesPanel";
import { getGamesForProvider } from "@/data/providerGames";
import { getGamingCategory, type GamingCategoryId } from "@/lib/gamingCategories";
import {
  listProvidersForCategory,
  resolveProviderForCategory,
} from "@/lib/gamingProviders";

type GameTab = "all" | "favorite";

interface GamingGamesViewProps {
  categoryId: GamingCategoryId;
  providerKey: string;
}

export function GamingGamesView({ categoryId, providerKey }: GamingGamesViewProps) {
  const meta = getGamingCategory(categoryId);
  if (!meta) notFound();

  const providers = listProvidersForCategory(meta);
  const provider = resolveProviderForCategory(meta, providerKey);
  if (!provider) notFound();

  const [tab, setTab] = useState<GameTab>("all");
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const games = useMemo(
    () => getGamesForProvider(provider.title, meta.lobbyCategory),
    [provider.title, meta.lobbyCategory],
  );

  const visibleGames = useMemo(() => {
    if (tab === "favorite") {
      return games.filter((g) => favorites.has(g.id) || g.favorite);
    }
    return games;
  }, [games, tab, favorites]);

  const toggleFav = (id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="gaming-games-layout">
      <GamingProviderSidebar meta={meta} providers={providers} activeKey={providerKey} />

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <Breadcrumb
          className="hidden px-0.5 sm:flex"
          items={[
            { label: "หน้าหลัก", href: "/" },
            { label: meta.breadcrumb, href: meta.basePath },
            { label: provider.title },
          ]}
          shareTitle={provider.title}
        />

        <GamingProviderGamesHeader
          providerTitle={provider.title}
          favoritesOnly={tab === "favorite"}
          onToggleFavoritesOnly={() => setTab((t) => (t === "favorite" ? "all" : "favorite"))}
        />

        <GamingProviderGamesPanel
          games={visibleGames}
          providerLabel={provider.title}
          favorites={favorites}
          onToggleFavorite={toggleFav}
          favoritesFilterActive={tab === "favorite"}
        />
      </div>
    </div>
  );
}
