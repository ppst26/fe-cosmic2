"use client";

import React, { useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { LobbyDesktopPageShell } from "@/app/components/layout/LobbyDesktopPageShell";
import { LotterySlipSummary } from "@/app/components/lottery/LotterySlipSummary";
import { fetchMemberSlip } from "@/app/hooks/api/pendingSlipRange";
import type { LotterySubmittedSlip } from "@/app/types/lotterySlip";
import { EmptyState, LoadingState } from "@/app/components/ui/StatusState";
import { useT } from "@/lib/i18n/I18nProvider";

/** รับเฉพาะ path ภายในเว็บ — กัน open redirect เช่น ?continue=https://evil.com หรือ //evil.com */
function toSafeInternalHref(href: string | null): string | null {
  if (!href || !href.startsWith("/") || href.startsWith("//") || href.startsWith("/\\")) {
    return null;
  }
  return href;
}

/**
 * หน้าสรุปโพยหลังส่งแทง — /lottery/slips/[slipId]
 */
export default function LotterySlipSummaryPage() {
  const t = useT("lottery");
  const common = useT("common");
  const urlParams = useParams();
  const searchParams = useSearchParams();
  const slipId = (urlParams?.slipId as string) || "";
  const continuePlayHref = toSafeInternalHref(searchParams.get("continue"));

  /** ผลโหลดผูกกับ slipId — loading คำนวณตอน render ไม่ต้อง set ใน effect */
  const [fetched, setFetched] = useState<{
    id: string;
    slip: LotterySubmittedSlip | null;
  } | null>(null);

  useEffect(() => {
    let cancelled = false;
    let timer: number | undefined;
    // A newly accepted slip can take a moment to be readable. Retry only the GET.
    async function load(attempt: number) {
      const data = await fetchMemberSlip(slipId).catch(() => null);
      if (cancelled) return;
      if (!data && continuePlayHref && attempt < 2) {
        timer = window.setTimeout(() => void load(attempt + 1), 400 * (attempt + 1));
        return;
      }
      setFetched({ id: slipId, slip: data });
    }
    void load(0);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [slipId, continuePlayHref]);

  const loading = fetched?.id !== slipId;
  const slip = loading ? null : fetched.slip;

  return (
    <LobbyDesktopPageShell
      activeCategoryId="lottery"
      subHeader={{ title: t("slips.summaryTitle"), backHref: "/lottery/slips" }}
      mainClassName="classic-detail lottery-slips-page mx-auto max-w-[var(--content-max)] pb-8 lg:mx-0 lg:max-w-none"
    >
      {loading ? (
        <LoadingState label={t("slips.loading")} />
      ) : slip ? (
        <LotterySlipSummary slip={slip} continuePlayHref={continuePlayHref ?? undefined} />
      ) : (
        <EmptyState
          className="mt-4"
          variant="card"
          title={t(continuePlayHref ? "slips.loadError" : "slips.notFoundTitle")}
          description={continuePlayHref ? t("summary.slipId", { id: slipId.slice(0, 8) }) : t("slips.notFoundDescription")}
          secondaryAction={{ label: common("retry"), onClick: () => window.location.reload() }}
          primaryAction={{ label: t("slips.viewAll"), href: "/lottery/slips" }}
        />
      )}
    </LobbyDesktopPageShell>
  );
}
