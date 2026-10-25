import type { CategoryId } from "@/app/types/lobby";

/** ไอคอน 3D โทนทอง — public/assets/3d/menu-icon-gold */
export const MENU_ICON_GOLD_BASE = "/assets/3d/menu-icon-gold";

/** path สาธารณะของไฟล์ในโฟลเดอร์ gold (รองรับชื่อที่มีช่องว่าง) */
export function menuIconGold(filename: string): string {
  return `${MENU_ICON_GOLD_BASE}/${encodeURI(filename)}`;
}

/** ไอคอนแท็บหมวด lobby (sidebar มือถือ + CategoryNav) — ชื่อไฟล์ต้องตรงกับในโฟลเดอร์ */
export const LOBBY_CATEGORY_ICON: Record<CategoryId, string> = {
  home: "/menu-icon/home.webp",
  casino: "/menu-icon/casino.webp",
  slots: "/menu-icon/slot.webp",
  fishing: "/menu-icon/fish.webp",
  sports: "/menu-icon/sport.webp",
  lottery: "/menu-icon/lotto.webp",
  cards: "/menu-icon/card.webp",
};

/** Bottom nav มือถือ — ฝาก · ถอน · เมนู · คืนยอด · ติดต่อ */
export const BOTTOM_NAV_ICON = {
  deposit: "/menu-icon/promotion.webp",
  withdraw: "/menu-icon/card.webp",
  menu: "/menu-icon/home.webp",
  cashback: "/menu-icon/wheel.webp",
  contact: "/menu-icon/profile.webp",
} as const;

/** ปุ่มกระดิ่งแจ้งเตือน (Header) */
export const NOTIFICATION_BELL_ICON = menuIconGold("notification.avif");

/** แถบ quick nav ใต้ปุ่มฝาก/ถอน (HeaderQuickNav) */
export const HEADER_QUICK_NAV_ICON = {
  rank: "/menu-icon/vip.webp",
  promotions: "/menu-icon/promotion.webp",
  commission: "/menu-icon/cashback.webp",
  gemsStore: "/menu-icon/diamond.webp",
} as const;
