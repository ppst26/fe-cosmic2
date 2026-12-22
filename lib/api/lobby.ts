import { DESKTOP_PLAYER_PANEL_MOCK } from "@/app/data/desktopLobbyMockData";
import { HALL_OF_FAME_DATA } from "@/app/data/hallOfFameMockData";
import {
  HOT_JACKPOT_RANDOM_POOL,
  HOT_JACKPOT_RECOMMEND_ITEMS,
  type HotJackpotPoolGame,
  type HotJackpotRecommendItem,
} from "@/app/data/hotJackpotRecommendData";
import { LOBBY_ANNOUNCEMENT_MESSAGES } from "@/app/data/lobbyAnnouncementMockData";
import {
  FEATURE_ACTIONS_DATA,
  GAME_SECTIONS_DATA,
  HOME_DESKTOP_PEEK_CAROUSEL_DATA,
  HOME_SLOTS_PROVIDER_ITEMS,
  INTRO_STATS_DATA,
  POPULAR_HIGHLIGHTS_DATA,
  PROMO_CAROUSEL_DATA,
  PROVIDERS_DATA,
  WELCOME_BANNER_SLIDES,
} from "@/app/data/lobbyMockData";
import { MOST_ONLINE_LOBBY_ITEMS } from "@/app/data/mostOnlineLobbyMockData";
import type {
  FeatureActionItem,
  GameItem,
  GameSectionData,
  HallOfFameRow,
  HallOfFameTabId,
  HighlightItem,
  HomeLobbyTournamentItem,
  IntroStats,
  MostOnlineLobbyItem,
  PromoItem,
  ProviderItem,
  WelcomeBannerSlide,
} from "@/app/types/lobby";
import { fetchActivities } from "./activities";
import type { ApiResult } from "./http";
import { mockResult } from "./mock";

/**
 * เนื้อหา lobby หน้าแรก (สาธารณะ) — ดึงฝั่ง server ใน app/(lobby)/layout.tsx ผ่าน loadLobbyContent()
 * ต่อ backend: แต่ละฟังก์ชันเปลี่ยนเป็น apiFetch(path) (ต้องตั้ง NEXT_PUBLIC_API_BASE_URL แบบ absolute เพราะเรียกจาก server)
 */

export interface HomeBannersData {
  backgroundUrl?: string;
  welcomeSlides: WelcomeBannerSlide[];
  promoCarousel: PromoItem[];
  peek: PromoItem[];
}

export interface HomeGamesData {
  sections: GameSectionData[];
  slotProviders: GameItem[];
}

export type HallOfFameData = Record<HallOfFameTabId, HallOfFameRow[]>;

/** แบนเนอร์ hero / promo / peek desktop — GET /api/lobby/banners */
export function fetchHomeBanners(): Promise<ApiResult<HomeBannersData>> {
  return mockResult({
    welcomeSlides: WELCOME_BANNER_SLIDES,
    promoCarousel: PROMO_CAROUSEL_DATA,
    peek: HOME_DESKTOP_PEEK_CAROUSEL_DATA,
  });
}

/** ไฮไลต์ + สถิติ intro — GET /api/lobby/highlights */
export function fetchHomeHighlights(): Promise<ApiResult<{ highlights: HighlightItem[]; intro: IntroStats }>> {
  return mockResult({ highlights: POPULAR_HIGHLIGHTS_DATA, intro: INTRO_STATS_DATA });
}

/** section เกมหน้าแรก — GET /api/lobby/games */
export function fetchHomeGames(): Promise<ApiResult<HomeGamesData>> {
  return mockResult({ sections: GAME_SECTIONS_DATA, slotProviders: HOME_SLOTS_PROVIDER_ITEMS });
}

/** ค่ายเกมหน้าแรก — GET /api/lobby/providers */
export function fetchHomeProviders(): Promise<ApiResult<ProviderItem[]>> {
  return mockResult(PROVIDERS_DATA);
}

/** การ์ด feature action — GET /api/lobby/feature-actions */
export function fetchHomeFeatureActions(): Promise<ApiResult<FeatureActionItem[]>> {
  return mockResult(FEATURE_ACTIONS_DATA);
}

/** แถบออนไลน์มากที่สุดหน้าแรก — GET /api/lobby/most-online */
export function fetchHomeMostOnline(): Promise<ApiResult<MostOnlineLobbyItem[]>> {
  return mockResult(MOST_ONLINE_LOBBY_ITEMS);
}

/**
 * กิจกรรม/ทายผลหน้าแรก — GET /api/lobby/tournaments
 * ใช้ thumbnail จากข้อมูลกิจกรรม (fetchActivities · imageUrl) ไม่ hardcode รูป · ข้ามรายการที่ไม่มีรูป
 * ต่อ backend: แทนด้วย apiFetch("/api/lobby/tournaments") ที่คืนรูปแบบเดียวกัน
 */
export async function fetchHomeTournaments(): Promise<ApiResult<HomeLobbyTournamentItem[]>> {
  const res = await fetchActivities();
  if (!res.ok) return res;
  return {
    ok: true,
    status: res.status,
    data: res.data.flatMap((activity) =>
      activity.imageUrl
        ? [{ id: activity.id, title: activity.title, imageSrc: activity.imageUrl, href: "/event" }]
        : [],
    ),
  };
}

/** ประกาศวิ่ง — GET /api/lobby/announcements */
export function fetchLobbyAnnouncements(): Promise<ApiResult<readonly string[]>> {
  return mockResult(LOBBY_ANNOUNCEMENT_MESSAGES);
}

/**
 * Hall of Fame รอบแรก — GET /api/lobby/hall-of-fame
 * หมายเหตุ: รายการที่แสดงสดสุ่มสร้างฝั่ง client (components/HallOfFame + hallOfFameGenerator) ไม่ต้องมี endpoint เพิ่ม
 */
export function fetchHallOfFame(): Promise<ApiResult<HallOfFameData>> {
  return mockResult(HALL_OF_FAME_DATA);
}

/** แผงผู้เล่น desktop — GET /api/lobby/desktop-player (ยังไม่มี UI ใช้) */
export function fetchDesktopPlayerPanel(): Promise<ApiResult<typeof DESKTOP_PLAYER_PANEL_MOCK>> {
  return mockResult(DESKTOP_PLAYER_PANEL_MOCK);
}

export interface HotJackpotsData {
  /** การ์ดเกมแตกดีที่แสดงประจำ */
  items: HotJackpotRecommendItem[];
  /** พูลเกมสำหรับการ์ดสุ่ม — ฝั่ง client สุ่มสลับแสดงเรื่อยๆ */
  pool: HotJackpotPoolGame[];
}

/**
 * เกมแตกดีหน้าแรก — GET /api/lobby/hot-jackpots
 * mock ใช้ภาพจาก assets · ต่อ backend: ส่ง coverSrc/ยอดแจ็คพอต/พูลเกมมาจากระบบ
 */
export function fetchHotJackpots(): Promise<ApiResult<HotJackpotsData>> {
  return mockResult({ items: HOT_JACKPOT_RECOMMEND_ITEMS, pool: HOT_JACKPOT_RANDOM_POOL });
}

/** ทุกอย่างที่หน้า lobby ใช้ — ส่งเป็น props ให้ HomeLobbyPage */
export interface LobbyContent {
  banners: HomeBannersData;
  games: HomeGamesData;
  mostOnline: MostOnlineLobbyItem[];
  tournaments: HomeLobbyTournamentItem[];
  announcements: readonly string[];
  hallOfFame: HallOfFameData;
  hotJackpots: HotJackpotsData;
}

const EMPTY_HALL_OF_FAME: HallOfFameData = { "latest-winner": [], "top-win-multiple": [] };
const EMPTY_HOT_JACKPOTS: HotJackpotsData = { items: [], pool: [] };

function orFallback<T>(res: ApiResult<T>, fallback: T, label: string): T {
  if (res.ok) return res.data;
  console.error(`[lobby] โหลด ${label} ไม่สำเร็จ:`, res.error.message);
  return fallback;
}

/**
 * โหลดเนื้อหา lobby พร้อมกัน — ส่วนที่พลาดใช้ค่าว่าง (หน้าไม่พังทั้งหน้า)
 * ใช้ใน app/(lobby)/layout.tsx (server)
 */
export async function loadLobbyContent(): Promise<LobbyContent> {
  const [banners, games, mostOnline, tournaments, announcements, hallOfFame, hotJackpots] = await Promise.all([
    fetchHomeBanners(),
    fetchHomeGames(),
    fetchHomeMostOnline(),
    fetchHomeTournaments(),
    fetchLobbyAnnouncements(),
    fetchHallOfFame(),
    fetchHotJackpots(),
  ]);
  return {
    banners: orFallback(banners, { welcomeSlides: [], promoCarousel: [], peek: [] }, "banners"),
    games: orFallback(games, { sections: [], slotProviders: [] }, "games"),
    mostOnline: orFallback(mostOnline, [], "most online"),
    tournaments: orFallback(tournaments, [], "tournaments"),
    announcements: orFallback(announcements, [], "announcements"),
    hallOfFame: orFallback(hallOfFame, EMPTY_HALL_OF_FAME, "hall of fame"),
    hotJackpots: orFallback(hotJackpots, EMPTY_HOT_JACKPOTS, "hot jackpots"),
  };
}
