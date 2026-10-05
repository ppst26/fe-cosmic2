import type { VipModalTabId } from "@/app/types/vip";

/** query บนหน้า /rank — แท็บระดับ / แร็งค์ / สิทธิประโยชน์ */
export const VIP_PAGE_TAB_QUERY_KEY = "tab";

/**
 * อ่านแท็บจาก ?tab= บนหน้า VIP / แร็งค์
 */
export function parseVipPageTab(value: string | null): VipModalTabId {
  if (value === "rank" || value === "benefits") return value;
  return "my-level";
}

/**
 * href หน้าแร็งค์ — default ไม่ใส่ query เมื่อเป็นระดับของฉัน
 */
export function vipPageHref(tab: VipModalTabId = "my-level"): string {
  if (tab === "my-level") return "/rank";
  return `/rank?${VIP_PAGE_TAB_QUERY_KEY}=${tab}`;
}
