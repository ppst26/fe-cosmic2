import type { MessageKey } from "@/lib/i18n/messages";
import type { CategoryId } from "@/app/types/lobby";

export type GamingCategoryId = "slot" | "casino" | "sport" | "fish" | "card";

export interface GamingCategoryMeta {
  id: GamingCategoryId;
  /** key แปลชื่อหมวด — render ด้วย useT("home")(labelKey) */
  labelKey: MessageKey<"home">;
  /** id หมวดแบบ glass (CategoryId ใน app/types/lobby) */
  lobbyCategoryId: CategoryId;
  basePath: string;
}

export const GAMING_CATEGORIES: Record<GamingCategoryId, GamingCategoryMeta> = {
  slot: { id: "slot", labelKey: "categories.slots", lobbyCategoryId: "slots", basePath: "/slots" },
  casino: { id: "casino", labelKey: "categories.casino", lobbyCategoryId: "casino", basePath: "/casino" },
  sport: { id: "sport", labelKey: "categories.sports", lobbyCategoryId: "sports", basePath: "/sport" },
  fish: { id: "fish", labelKey: "categories.fishing", lobbyCategoryId: "fishing", basePath: "/fishing" },
  card: { id: "card", labelKey: "categories.cards", lobbyCategoryId: "cards", basePath: "/cards" },
};

export function getGamingCategory(id: string): GamingCategoryMeta | null {
  if (id in GAMING_CATEGORIES) {
    return GAMING_CATEGORIES[id as GamingCategoryId];
  }
  return null;
}

export function lobbyCategoryForPath(pathname: string) {
  return Object.values(GAMING_CATEGORIES).find(
    ({ basePath }) => pathname === basePath || pathname.startsWith(basePath + "/")
  );
}
