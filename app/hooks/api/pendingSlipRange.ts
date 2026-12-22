"use client";

import { isMockMode } from "@/lib/api/mock";
import { previewSlips } from "@/lib/lottery/memberSlips";
import { fetchLotterySlip } from "@/lib/lottery/fetchLotterySlip";
import { useApi } from "@/app/hooks/useApi";
import { fetchLotterySlipPage } from "@/lib/lottery/fetchLotterySlip";
import { MAX_SLIP_PAGE_SIZE } from "@/lib/lottery/slipFilters";
import type { LotterySubmittedSlip } from "@/app/types/lotterySlip";

// The two API scopes have independent cursors. Neither scope alone represents
// the settled tab, and server date filters use settlement rather than purchase.
export function useMemberSlips(enabled = true) {
  return useApi<LotterySubmittedSlip[]>(enabled ? ["lottery-slips", "member-history"] : null, async () => {
    const records = new Map<string, LotterySubmittedSlip>();
    for (const scope of ["pending", "history"] as const) {
      const visited = new Set<string>();
      let cursor: string | undefined;
      do {
        const response = await fetchLotterySlipPage({ scope, cursor, limit: MAX_SLIP_PAGE_SIZE });
        if (!response.ok) return response;
        for (const slip of response.data.slips) records.set(slip.id, slip);
        cursor = response.data.nextCursor ?? undefined;
        if (cursor && visited.has(cursor)) throw new Error("Repeated lottery cursor");
        if (cursor) visited.add(cursor);
      } while (cursor);
    }
    return { ok: true as const, status: 200, data: isMockMode() ? [...records.values()].flatMap(previewSlips) : [...records.values()] };
  }, { auth: true });
}

export async function fetchMemberSlip(id: string) {
  if (!isMockMode()) return fetchLotterySlip(id);
  const parent = /^demo-[1-7]-([a-f0-9]{32})$/.exec(id);
  const slip = await fetchLotterySlip(parent?.[1] ?? id);
  return slip ? previewSlips(slip).find(row => row.id === id) ?? null : null;
}
