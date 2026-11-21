"use client";

import React, { useMemo, useState } from "react";
import { notFound } from "next/navigation";
import { GamingFilterSidebar, GamingProviderChips, categoryShowsProviderLogos } from "@/components/gaming/GamingFilterSidebar";
import { GamingListHeader } from "@/components/gaming/GamingListHeader";
import { GamingProviderGamesPanel } from "@/components/gaming/GamingProviderGamesPanel";
import { resolveCategoryProviderId } from "@/lib/categoryProviderPaths";
import { getGamingCategory, type GamingCategoryId } from "@/lib/gamingCategories";
import { useT } from "@/lib/i18n/I18nProvider";
import { useGamingProviders, useProviderGames } from "@/app/hooks/api/games";

type GameTab = "all" | "favorite";

interface GamingGamesViewProps {
  categoryId: GamingCategoryId;
  providerKey: string;
}

/** สล็อตใช้ slug ตรง · ยิงปลา/เกมไพ่ แปลงผ่าน resolveCategoryProviderId (เหมือน LobbyProviderGamesView ของ glass) */
export function resolveProviderId(categoryId: GamingCategoryId, slug: string): string {
  if (categoryId === "fish") return resolveCategoryProviderId("fishing", slug);
  if (categoryId === "card") return resolveCategoryProviderId("cards", slug);
  if (categoryId === "casino") return resolveCategoryProviderId("casino", slug);
  return slug;
}

export function GamingGamesView({ categoryId, providerKey }: GamingGamesViewProps) {
  const meta = getGamingCategory(categoryId);
  if (!meta) notFound();

  const providerApi = useGamingProviders(categoryId);
  const providers = providerApi.data ?? [];
  const provider = providers.find((p) => p.key === providerKey) ?? null;
  // ยังโหลดรายการค่ายไม่เสร็จ = ยังไม่รู้ว่ามีค่ายนี้ไหม → ไม่ 404 จนกว่าข้อมูลจะมา
  if (providerApi.data && !provider) notFound();

  const t = useT("games");
  const [query, setQuery] = useState("");
  const [tab] = useState<GameTab>("all");
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const gamesApi = useProviderGames(categoryId, providerKey);
  const games = useMemo(() => gamesApi.data ?? [], [gamesApi.data]);

  const visibleGames = useMemo(() => {
    const q = query.toLowerCase().trim();
    const base = tab === "favorite" ? games.filter((g) => favorites.has(g.id) || g.isFavorite) : games;
    return q ? base.filter((g) => g.title.toLowerCase().includes(q)) : base;
  }, [games, tab, favorites, query]);

  const toggleFav = (id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  if (!provider || !gamesApi.data) return null;

  return (
    <div className="gaming-games-layout">
      <GamingFilterSidebar
        meta={meta}
        providers={providers}
        activeKey={providerKey}
        resultCount={visibleGames.length}
        resultUnit="เกม"
      />

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        {categoryShowsProviderLogos(meta) ? <GamingProviderChips providers={providers} activeKey={providerKey} /> : null}
        <GamingListHeader
          title={provider.title}
          countLabel={t("providerGames.gameCount", { count: visibleGames.length })}
          backHref={meta.basePath}
          backLabel="back"
          searchValue={query}
          onSearchChange={setQuery}
          searchPlaceholder={t("providerGames.searchPlaceholder")}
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
