import type { ProviderGameItem } from "@/app/types/providers";
import source from "./memberCatalog.json";
import { mockResult } from "./mock";

const groups: Record<string, string> = {
  slots: "slot", fishing: "fish", cards: "card", casino: "casino", sport: "sport",
};

export interface CatalogGame extends ProviderGameItem {
  providerTitle: string;
  favoriteScope: string;
}

export const gamesByPath = new Map<string, CatalogGame[]>();
for (const [path, rows] of Object.entries(source)) {
  const [, category, key] = path.split("/");
  const favoriteScope = groups[category] + ":" + key;
  gamesByPath.set(path, rows.map(([providerId, id, title, providerTitle]) => ({
    id, title, providerId, providerTitle, favoriteScope,
    artType: "initial",
    bgGradient: "from-[var(--bg-surface-2)] to-[var(--bg-app)]",
    accentColor: "var(--text-secondary)",
  })));
}

const index = [...gamesByPath.values()].flat().map(game => ({
  game, provider: game.providerTitle,
  text: [game.title, game.providerId, game.providerTitle, game.id].join(" ").toLowerCase(),
}));

export function searchCatalog(query: string) {
  const term = query.toLowerCase().trim();
  return term.length < 3 ? [] : index.filter(({text}) => text.includes(term));
}

export function fetchCatalogSearch(query: string) {
  return mockResult({ items: searchCatalog(query) });
}
