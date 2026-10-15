import { CARDS_ITEMS } from "@/app/data/cardsProvidersData";
import { CASINO_ITEMS } from "@/app/data/casinoProvidersData";
import { FISHING_ITEMS } from "@/app/data/fishingProvidersData";
import { FEATURED_SLOT_PROVIDERS, GRID_SLOT_PROVIDERS } from "@/app/data/slotProvidersData";
import { SPORT_ITEMS } from "@/app/data/sportProvidersData";
import {
  CARD_PROVIDER_NAV_LOGOS,
  FISH_PROVIDER_NAV_LOGOS,
  providerNavLogoSrc,
  slotProviderNavLogoSrc,
} from "@/data/slotProviderNavLogos";
import type { GamingCategoryMeta } from "@/lib/gamingCategories";

export type GamingProviderEntry = {
  /** slug ใน URL: /slots/[key] · /fishing/[key] · /cards/[key] · /sport/[key] */
  key: string;
  title: string;
  image?: string;
  shortName?: string;
  /** ปลายทางเมื่อกดการ์ด — คาสิโนเข้าหน้าเล่นตรง (เหมือน glass) */
  href: string;
  /** โลโก้แนวนอนในแถบซ้าย */
  navLogo?: boolean;
};

function lastSegment(href: string): string {
  return href.split("/").filter(Boolean).pop() ?? href;
}

/** รายการค่ายต่อหมวด — ข้อมูลชุดเดียวกับ glass (app/data/*ProvidersData) */
export function listProvidersForCategory(meta: GamingCategoryMeta): GamingProviderEntry[] {
  switch (meta.id) {
    case "slot":
      return [...FEATURED_SLOT_PROVIDERS, ...GRID_SLOT_PROVIDERS].map((p) => {
        const navLogo = slotProviderNavLogoSrc(p.id);
        return {
          key: p.id,
          title: p.name,
          // สล็อตแสดงเฉพาะโลโก้ค่าย (public/slot provider logo) — ไม่ใช้ภาพปกเกม; ค่ายที่ไม่มีโลโก้แสดงเป็นชื่อ
          image: navLogo,
          navLogo: Boolean(navLogo),
          href: p.href || `/slots/${p.id}`,
        };
      });
    case "casino":
      return CASINO_ITEMS.map((p) => ({ key: p.id, title: p.title, image: p.coverSrc, href: p.href }));
    case "sport":
      return SPORT_ITEMS.map((p) => ({ key: lastSegment(p.href), title: p.title, image: p.coverSrc, href: p.href }));
    case "fish":
      return FISHING_ITEMS.map((p) => {
        const logo = providerNavLogoSrc(FISH_PROVIDER_NAV_LOGOS, lastSegment(p.href));
        return { key: lastSegment(p.href), title: p.title, image: logo, navLogo: Boolean(logo), href: p.href };
      });
    case "card":
      return CARDS_ITEMS.map((p) => {
        const logo = providerNavLogoSrc(CARD_PROVIDER_NAV_LOGOS, lastSegment(p.href));
        return { key: lastSegment(p.href), title: p.title, image: logo, navLogo: Boolean(logo), href: p.href };
      });
  }
}

export function resolveProviderForCategory(
  meta: GamingCategoryMeta,
  providerKey: string,
): GamingProviderEntry | null {
  return listProvidersForCategory(meta).find((p) => p.key === providerKey) ?? null;
}
