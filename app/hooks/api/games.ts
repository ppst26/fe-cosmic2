"use client";

import { fetchGameLaunch, fetchGameSearch, fetchProviderGames, type ProviderGamesView } from "@/lib/api/games";
import { fetchGamingProviders } from "@/lib/api/gamingProviders";
import type { GamingCategoryId } from "@/lib/gamingCategories";
import { useApi } from "@/app/hooks/useApi";

/** ค่ายเกมของหมวด (โลโก้มาจาก API — ดู lib/api/gamingProviders.ts) */
export const useGamingProviders = (categoryId: GamingCategoryId) =>
  useApi(["gaming-providers", categoryId], () => fetchGamingProviders(categoryId));

/** เกมของค่าย (providerKey = null → ยังไม่ขอ) — ดู lib/api/games.ts */
export const useProviderGames = (
  categoryId: GamingCategoryId,
  providerKey: string | null,
  view: ProviderGamesView = "page",
) =>
  useApi(
    providerKey ? ["provider-games", categoryId, providerKey, view] : null,
    () => fetchProviderGames({ categoryId, providerKey: providerKey ?? "", view }),
  );

/** ค้นหาเกม — คงผลเดิมระหว่างพิมพ์ต่อ (keepPreviousData) กันรายการกระพริบ */
export const useGameSearch = (q: string) =>
  useApi(["game-search", q], () => fetchGameSearch(q), { swr: { keepPreviousData: true } });

/** ขอเปิดเกม (หน้า /play) — ไม่ต้องล็อกอินระหว่างยังเป็น mock */
export const useGameLaunch = (gameId: string, title: string, provider?: string) =>
  useApi(["game-launch", gameId], () => fetchGameLaunch({ gameId, title, provider }));
