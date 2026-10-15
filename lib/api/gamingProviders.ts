import { getGamingCategory, type GamingCategoryId } from "@/lib/gamingCategories";
import { listProvidersForCategory, type GamingProviderEntry } from "@/lib/gamingProviders";
import type { ApiResult } from "./http";
import { mockResult } from "./mock";

/**
 * รายการค่ายเกมของหมวด (สล็อต/คาสิโน/ยิงปลา/กีฬา/เกมไพ่) — GET /api/games/providers?category=slot|casino|fish|sport|card
 * backend ต้องส่ง image = URL โลโก้ค่าย (slot/fish) หรือภาพปกค่าย (หมวดอื่น) มากับข้อมูล
 * ตอนนี้ mock อ่านรูปจาก public/slot provider logo (ผ่าน data/slotProviderNavLogos.ts) เพื่อดูภาพก่อนเท่านั้น
 *
 * ต่อ backend: return apiFetch<GamingProviderEntry[]>(`/api/games/providers?category=${categoryId}`)
 */
export function fetchGamingProviders(categoryId: GamingCategoryId): Promise<ApiResult<GamingProviderEntry[]>> {
  const meta = getGamingCategory(categoryId);
  // ข้อมูลค่ายสล็อตมี key ซ้ำ (featured + grid) — backend ต้องส่ง key ไม่ซ้ำ จึงตัดซ้ำที่ชั้นนี้
  const seen = new Set<string>();
  const list = (meta ? listProvidersForCategory(meta) : []).filter((p) => (seen.has(p.key) ? false : (seen.add(p.key), true)));
  return mockResult(list);
}
