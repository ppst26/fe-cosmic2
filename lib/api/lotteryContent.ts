import { apiFetch, type ApiResult } from "./http";
import { isMockMode } from "./mock";
import { ENDPOINTS } from "./endpoints";
import type { LotteryResultsDay } from "@/app/types/lottery";
import type {
  LotteryCatalogData, LotteryHubData, LotteryMarketsData, LotteryPlayRoundsData,
  YikiBoardData, ThaiLottoBoardData, LotteryRulesData,
} from "@/lib/lottery/mockContent";
export type {
  LotteryCatalogData, LotteryHubData, LotteryMarketsData, LotteryPlayRoundsData,
  YikiBoardData, ThaiLottoBoardData, LotteryRulesData,
} from "@/lib/lottery/mockContent";

/** Browser uses HTTP; SSR mock shares the route provider without loopback requests.
 * Setting NEXT_PUBLIC_API_BASE_URL switches to the backend. Errors never fall back to mock.
 */
async function readLottery<T>(path: string, query?: Record<string, string>): Promise<ApiResult<T>> {
  if (isMockMode() && typeof window === "undefined") {
    const { readMockLotteryContent } = await import("@/lib/lottery/mockContent");
    return readMockLotteryContent(path.slice("/api/lottery/".length), new URLSearchParams(query)) as Promise<ApiResult<T>>;
  }
  return apiFetch<T>(path, { query, cache: "no-store" });
}

export const fetchLotteryCatalog = () => readLottery<LotteryCatalogData>(ENDPOINTS.fetchLotteryCatalog.path);
export const fetchLotteryHub = () => readLottery<LotteryHubData>(ENDPOINTS.fetchLotteryHub.path);
export const fetchLotteryMarkets = () => readLottery<LotteryMarketsData>(ENDPOINTS.fetchLotteryMarkets.path);
export const fetchYikiBoard = () => readLottery<YikiBoardData>(ENDPOINTS.fetchYikiBoard.path);
export const fetchThaiLottoBoard = () => readLottery<ThaiLottoBoardData>(ENDPOINTS.fetchThaiLottoBoard.path);

export function fetchLotteryPlayRounds(slug: string, from?: Date) {
  if (from && Number.isNaN(from.getTime())) return Promise.resolve<ApiResult<LotteryPlayRoundsData>>({
    ok: false, error: { code: "HTTP", status: 400, message: "เวลาเริ่มต้นไม่ถูกต้อง" },
  });
  return readLottery<LotteryPlayRoundsData>(
    ENDPOINTS.fetchLotteryPlayRounds.path.replace(":slug", encodeURIComponent(slug)),
    from ? { from: from.toISOString() } : undefined,
  );
}
export const fetchLotteryResults = (date: string) =>
  readLottery<LotteryResultsDay>(ENDPOINTS.fetchLotteryResults.path, { date });
export const fetchLotteryRules = (slug: string) => readLottery<LotteryRulesData>(
  ENDPOINTS.fetchLotteryRules.path.replace(":slug", encodeURIComponent(slug)),
);
