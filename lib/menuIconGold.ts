import type { CategoryId } from "@/app/types/lobby";

/** ไอคอน 3D โทนทอง — public/assets/3d/menu-icon-gold */
export const MENU_ICON_GOLD_BASE = "/assets/3d/menu-icon-gold";

/** path สาธารณะของไฟล์ในโฟลเดอร์ gold (รองรับชื่อที่มีช่องว่าง) */
export function menuIconGold(filename: string): string {
  return `${MENU_ICON_GOLD_BASE}/${encodeURI(filename)}`;
}

/** ไอคอนแท็บหมวด lobby (sidebar มือถือ + CategoryNav) — ชื่อไฟล์ต้องตรงกับในโฟลเดอร์ */
export const LOBBY_CATEGORY_ICON: Record<CategoryId, string> = {
  home: menuIconGold("home.avif"),
  casino: menuIconGold("casino.avif"),
  slots: "/menu-icon/slot.avif",
  fishing: menuIconGold("fish.avif"),
  sports: menuIconGold("sport.avif"),
  lottery: menuIconGold("lotto.avif"),
  cards: menuIconGold("card.avif"),
};

/** Bottom nav มือถือ — ฝาก · ถอน · เมนู · คืนยอด · ติดต่อ */
export const BOTTOM_NAV_ICON = {
  deposit: menuIconGold("promotion.avif"),
  withdraw: menuIconGold("card.avif"),
  menu: menuIconGold("home.avif"),
  cashback: menuIconGold("wheels.avif"),
  contact: menuIconGold("profile.avif"),
} as const;

/** ปุ่มกระดิ่งแจ้งเตือน (Header) */
export const NOTIFICATION_BELL_ICON = menuIconGold("notification.avif");

/** แถบ quick nav ใต้ปุ่มฝาก/ถอน (HeaderQuickNav) */
export const HEADER_QUICK_NAV_ICON = {
  rank: menuIconGold("rank.avif"),
  promotions: menuIconGold("promotion.avif"),
  commission: menuIconGold("casino.avif"),
  gemsStore: menuIconGold("diamond store.avif"),
} as const;
