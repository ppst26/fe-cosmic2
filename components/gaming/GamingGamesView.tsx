"use client";

import { useLocale } from "@/lib/i18n/navigation";
import { useRecentGames } from "@/app/hooks/api/recentGames";
import { useFavorites } from "@/app/hooks/api/favorites";
import React, { useMemo, useState } from "react";
import { notFound } from "next/navigation";
import { GamingListHeader } from "@/components/gaming/GamingListHeader";
import { GamingProviderGamesPanel } from "@/components/gaming/GamingProviderGamesPanel";
import { resolveCategoryProviderId } from "@/lib/categoryProviderPaths";
import { getGamingCategory, type GamingCategoryId } from "@/lib/gamingCategories";
import { useT } from "@/lib/i18n/I18nProvider";
import { useFeatureProviders, useMemberGames } from "@/app/hooks/api/featureProviders";
import { useGamingProviders } from "@/app/hooks/api/games";

type GameTab = "all" | "favorite" | "recent";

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

  const providerApi = useFeatureProviders(categoryId);
  const legacy = useGamingProviders(categoryId);
  const providers = providerApi.data ?? [];
  const provider = providers.find(p => p.href === meta.basePath + "/" + providerKey)
    ?? providers.find(p => p.key === providerKey)
    ?? providers.find(p => p.localKey === providerKey)
    ?? legacy.data?.find(p => p.key === providerKey) ?? null;
  // ยังโหลดรายการค่ายไม่เสร็จ = ยังไม่รู้ว่ามีค่ายนี้ไหม → ไม่ 404 จนกว่าข้อมูลจะมา
  if (providerApi.data && legacy.data && !provider) notFound();

  const t = useT("games");
  const [query, setQuery] = useState("");
  const en = useLocale() === "en";
  const [tab, setTab] = useState<GameTab>("all");
  const key = provider?.key ?? providerKey;
  const { selected, toggle } = useFavorites(categoryId + ":" + key);

  const localKey = providers.find(p => p.key === key)?.localKey ?? key;
  const gamesApi = useMemberGames(categoryId, provider?.href, localKey);
  const games = useMemo(() => gamesApi.data ?? [], [gamesApi.data]);
  const [page, setPage] = useState({ query, tab, key, limit: 48 });
  const limit = page.query === query && page.tab === tab && page.key === key ? page.limit : 48;

  const { data: recent } = useRecentGames();
  const positions = new Map(recent.map((id, index) => [id, index]));
  const position = (game: typeof games[number]) => positions.get(JSON.stringify([game.providerId, game.id])) ?? -1;
  const favorites = new Set(games.filter(g => selected(g.id, g.isFavorite)).map(g => g.id));
  const visibleGames = (() => {
    const q = query.toLowerCase().trim();
    const base = tab === "recent" ? games.filter(game => position(game) >= 0).sort((a,b) => position(a) - position(b))
      : tab === "favorite" ? games.filter((g) => favorites.has(g.id)) : games;
    return q ? base.filter((g) => g.title.toLowerCase().includes(q)) : base;
  })();

  if (providerApi.error || gamesApi.error) return <button onClick={() => { providerApi.refresh(); gamesApi.refresh(); }}>{en ? "Retry" : "ลองอีกครั้ง"}</button>;
  if (!provider || !gamesApi.data) return <p role="status">{en ? "Loading…" : "กำลังโหลด…"}</p>;

  return (
    <div className="gaming-games-layout mx-auto w-full max-w-[1146px]">

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <GamingListHeader
          title={provider.title}
          countLabel={t("providerGames.gameCount", { count: visibleGames.length })}
          backHref={meta.basePath}
          backLabel={en ? "Back to providers" : "กลับหน้าค่ายเกม"}
          searchValue={query}
          onSearchChange={setQuery}
          searchPlaceholder={t("providerGames.searchPlaceholder")}
        />

        <div className="order-last mt-2 flex flex-wrap justify-center gap-2">
          {(["all","favorite","recent"] as const).map(id => <button key={id} aria-pressed={tab === id} onClick={() => setTab(id)}
            className="shrink-0 rounded-[var(--radius-pill)] bg-[var(--bg-surface)] px-3 py-2 text-xs aria-pressed:bg-[var(--surface-selected)]">
            {id === "all" ? (en ? "All" : "ทั้งหมด") : id === "recent" ? (en ? "Recently played" : "เล่นล่าสุด") : (en ? "Favorites" : "รายการโปรด")}
          </button>)}
        </div>
        {!visibleGames.length && <div role="status" className="space-y-2 py-8 text-center">
          <strong>{en ? "No matching games" : "ไม่พบเกมที่ค้นหา"}</strong>
          <p className="text-sm text-[var(--text-secondary)]">{en ? "Try another search or clear the search box to see all games." : "ลองค้นหาด้วยคำค้นอื่น หรือล้างช่องค้นหาเพื่อดูเกมทั้งหมด"}</p>
        </div>}
        <GamingProviderGamesPanel
          games={visibleGames.slice(0,limit)}
          providerLabel={provider.title}
          favorites={favorites}
          onToggleFavorite={id => toggle(id, games.find(g => g.id === id)?.isFavorite)}
          favoritesFilterActive={tab === "favorite"}
        />
        {visibleGames.length > limit && (
          <button className="button-dark-purple mx-auto my-4 h-11 px-6"
            onClick={() => setPage({ query, tab, key, limit: limit + 48 })}>
            {en ? "Load more" : "ดูเพิ่มเติม"}
          </button>
        )}
      </div>
    </div>
  );
}
