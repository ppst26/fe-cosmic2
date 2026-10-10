"use client";

import React, { useMemo, useState } from "react";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { GamingProviderSidebar } from "@/components/gaming/GamingProviderSidebar";
import { GamingProviderGamesHeader } from "@/components/gaming/GamingProviderGamesHeader";
import { GamingProviderGamesPanel } from "@/components/gaming/GamingProviderGamesPanel";
import { getGamesByProvider } from "@/app/data/providerGamesData";
import { resolveCategoryProviderId } from "@/lib/categoryProviderPaths";
import { useT } from "@/lib/i18n/I18nProvider";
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

/** สล็อตใช้ slug ตรง · ยิงปลา/เกมไพ่ แปลงผ่าน resolveCategoryProviderId (เหมือน LobbyProviderGamesView ของ glass) */
function resolveProviderId(categoryId: GamingCategoryId, slug: string): string {
  if (categoryId === "fish") return resolveCategoryProviderId("fishing", slug);
  if (categoryId === "card") return resolveCategoryProviderId("cards", slug);
  if (categoryId === "casino") return resolveCategoryProviderId("casino", slug);
  return slug;
}

export function GamingGamesView({ categoryId, providerKey }: GamingGamesViewProps) {
  const t = useT("home");
  const meta = getGamingCategory(categoryId);
  if (!meta) notFound();

  const providers = listProvidersForCategory(meta);
  const provider = resolveProviderForCategory(meta, providerKey);
  if (!provider) notFound();

  const [tab, setTab] = useState<GameTab>("all");
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const games = useMemo(
    () => getGamesByProvider(resolveProviderId(meta.id, providerKey)),
    [meta.id, providerKey],
  );

  const visibleGames = useMemo(() => {
    if (tab === "favorite") {
      return games.filter((g) => favorites.has(g.id) || g.isFavorite);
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
            { label: t("categories.home"), href: "/" },
            { label: t(meta.labelKey), href: meta.basePath },
            { label: provider.title },
          ]}
          shareTitle={provider.title}
        />

        <GamingProviderGamesHeader
          providerTitle={provider.title}
          favoritesOnly={tab === "favorite"}
          onToggleFavoritesOnly={() => setTab((prev) => (prev === "favorite" ? "all" : "favorite"))}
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
