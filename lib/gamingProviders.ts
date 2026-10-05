import { LOBBY_GAMES } from "@/data/games";
import { PROVIDERS } from "@/data/providers";
import { slotProviderNavLogoSrc } from "@/data/slotProviderNavLogos";
import type { GamingCategoryMeta } from "@/lib/gamingCategories";

export type GamingProviderEntry = {
  key: string;
  title: string;
  image?: string;
  shortName?: string;
  /** โลโก้แนวนอนในแถบซ้าย */
  navLogo?: boolean;
};

export function listProvidersForCategory(meta: GamingCategoryMeta): GamingProviderEntry[] {
  if (meta.id === "slot") {
    return PROVIDERS.map((p) => ({
      key: p.id,
      title: p.name,
      image: slotProviderNavLogoSrc(p.id) ?? p.image,
      shortName: p.shortName,
      navLogo: Boolean(slotProviderNavLogoSrc(p.id)),
    }));
  }

  return LOBBY_GAMES.filter((g) => g.category === meta.lobbyCategory).map((g) => ({
    key: String(g.id),
    title: g.title,
    image: g.image,
  }));
}

export function resolveProviderForCategory(
  meta: GamingCategoryMeta,
  providerKey: string,
): GamingProviderEntry | null {
  return listProvidersForCategory(meta).find((p) => p.key === providerKey) ?? null;
}
