import type { ProviderGameItem } from "@/app/types/providers";
import type { CatalogGame } from "./api/catalogGames";
import { buildGamePlayHref } from "./gamePlayPaths";

export function memberGameLink(game: ProviderGameItem, provider?: string) {
  const label = (game as Partial<CatalogGame>).providerTitle;
  if (label) {
    const params = new URLSearchParams({ gameCode: game.id, title: game.title, provider: label });
    return "/play/" + encodeURIComponent(game.providerId) + "?" + params;
  }
  return buildGamePlayHref({ id: game.id, title: game.title, provider });
}

export function favoriteScope(game: ProviderGameItem) {
  return (game as Partial<CatalogGame>).favoriteScope ?? "slot:" + game.providerId;
}
