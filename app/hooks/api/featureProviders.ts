import { fetchGameSearch, fetchProviderGames } from "@/lib/api/games";
import { isMockMode, mockResult } from "@/lib/api/mock";
import type { GamingCategoryId } from "@/lib/gamingCategories";
import { featureProviders, matchingProviders } from "@/lib/api/featureProviders";
import { useApi } from "@/app/hooks/useApi";
import type { ProviderGameItem } from "@/app/types/providers";

export function useFeatureProviders(category: GamingCategoryId) {
  return useApi(["feature-providers", category], () => featureProviders(category));
}

export function useProviderSearch(term: string) {
  return matchingProviders(term);
}

export function useMemberGameSearch(query: string) {
  return useApi(query.length >= 3 ? ["member-search", query] : null, async () => {
    if (!isMockMode()) return fetchGameSearch(query);
    const { fetchCatalogSearch } = await import("@/lib/api/catalogGames");
    return fetchCatalogSearch(query);
  });
}

export function useMemberGames(categoryId: GamingCategoryId, path: string | undefined, providerKey: string) {
  return useApi<ProviderGameItem[]>(path ? ["member-games", path] : null, async () => {
    if (isMockMode() && path) {
      const { gamesByPath } = await import("@/lib/api/catalogGames");
      const games = gamesByPath.get(path);
      if (games) return mockResult(games);
    }
    return fetchProviderGames({
      categoryId, providerKey,
      view: categoryId === "casino" || categoryId === "sport" ? "lobby" : "page",
    });
  });
}
