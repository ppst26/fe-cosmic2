import { getGamesByProvider } from "@/app/data/providerGamesData";
import { getCasinoTablesByProvider, getSportTypesByProvider } from "@/app/data/lobbySubGames";
import type { ProviderGameItem } from "@/app/types/providers";
import { resolveCategoryProviderId } from "@/lib/categoryProviderPaths";
import { GAMING_CATEGORIES, type GamingCategoryId } from "@/lib/gamingCategories";
import { listProvidersForCategory } from "@/lib/gamingProviders";
import type { ApiResult } from "./http";
import { mockResult } from "./mock";

/** slug ค่ายใน URL → providerId ของข้อมูลเกม (สล็อตใช้ slug ตรง · ยิงปลา/เกมไพ่/คาสิโน แปลงผ่าน categoryProviderPaths) */
function resolveProviderId(categoryId: GamingCategoryId, slug: string): string {
  if (categoryId === "fish") return resolveCategoryProviderId("fishing", slug);
  if (categoryId === "card") return resolveCategoryProviderId("cards", slug);
  if (categoryId === "casino") return resolveCategoryProviderId("casino", slug);
  return slug;
}

/** มุมมองรายการเกมของค่าย — page = หน้ารายค่าย · lobby = drilldown ในหน้าแรกมือถือ (คาสิโน=โต๊ะ · กีฬา=ประเภทกีฬา) */
export type ProviderGamesView = "page" | "lobby";

/**
 * รายการเกมของค่าย — GET /api/games/providers/:providerKey/games?category=slot|fish|card|casino|sport&view=page|lobby
 * backend ต้องส่ง path ภาพปกมากับเกมแต่ละรายการ · ตอนนี้ mock ใช้ภาพ/สีจาก assets เพื่อดูภาพก่อน
 *
 * ต่อ backend: return apiFetch<ProviderGameItem[]>(\`/api/games/providers/\${providerKey}/games?category=...\`)
 */
export function fetchProviderGames(input: {
  categoryId: GamingCategoryId;
  providerKey: string;
  view?: ProviderGamesView;
}): Promise<ApiResult<ProviderGameItem[]>> {
  const { categoryId, providerKey, view = "page" } = input;
  if (view === "lobby") {
    if (categoryId === "casino") return mockResult(getCasinoTablesByProvider(providerKey));
    if (categoryId === "sport") return mockResult(getSportTypesByProvider(providerKey));
  }
  return mockResult(getGamesByProvider(resolveProviderId(categoryId, providerKey)));
}

export interface SearchGameResult {
  game: ProviderGameItem;
  /** ชื่อค่ายที่แสดงบนการ์ด */
  provider: string;
}

export interface GameSearchData {
  items: SearchGameResult[];
}

const MIN_QUERY_LENGTH = 3;
const FEATURED_COUNT = 12;

/** รวมเกมจากค่ายสล็อต/ยิงปลา/เกมไพ่ (ข้อมูลชุดเดียวกับ glass) แล้วตัดซ้ำตามชื่อเกม */
function buildGameIndex(): SearchGameResult[] {
  const seen = new Set<string>();
  const out: SearchGameResult[] = [];
  const categories = [GAMING_CATEGORIES.slot, GAMING_CATEGORIES.fish, GAMING_CATEGORIES.card];
  for (const meta of categories) {
    for (const provider of listProvidersForCategory(meta)) {
      for (const game of getGamesByProvider(resolveProviderId(meta.id, provider.key))) {
        const key = game.title.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        out.push({ game, provider: provider.title });
      }
    }
  }
  return out;
}

/**
 * ค้นหาเกม — GET /api/games/search?q=
 * q สั้นกว่า 3 ตัวอักษร = คืนเกมแนะนำ (มีป้าย) ไม่เกิน 12 รายการ · ตรงชื่อเกมหรือชื่อค่าย = คืนทั้งหมดที่ตรง
 *
 * ต่อ backend: return apiFetch<GameSearchData>(\`/api/games/search?q=\${encodeURIComponent(q)}\`)
 */
export function fetchGameSearch(q: string): Promise<ApiResult<GameSearchData>> {
  const index = buildGameIndex();
  const term = q.trim().toLowerCase();
  if (term.length < MIN_QUERY_LENGTH) {
    return mockResult({ items: index.filter(({ game }) => Boolean(game.badge)).slice(0, FEATURED_COUNT) });
  }
  return mockResult({
    items: index.filter(
      ({ game, provider }) => game.title.toLowerCase().includes(term) || provider.toLowerCase().includes(term),
    ),
  });
}

export interface GameLaunchData {
  gameId: string;
  title: string;
  provider?: string;
  /** URL iframe ของเกมจากผู้ให้บริการ — null = ยังไม่มี (แสดงพื้นที่ mock) */
  launchUrl: string | null;
}

/**
 * ขอเปิดเกม — GET /api/games/:gameId/launch
 * mock คืน launchUrl = null เพื่อให้หน้า /play แสดงพื้นที่ mock เหมือนเดิม
 *
 * ต่อ backend: return apiFetch<GameLaunchData>(`/api/games/${gameId}/launch`) · backend สร้าง session เกม + launchUrl
 */
export function fetchGameLaunch(input: {
  gameId: string;
  title: string;
  provider?: string;
}): Promise<ApiResult<GameLaunchData>> {
  return mockResult({ gameId: input.gameId, title: input.title, provider: input.provider, launchUrl: null });
}
