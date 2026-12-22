"use client";

import { useMemberWallet } from "@/app/hooks/api/memberWallet";

import React from "react";
import Image from "next/image";
import { GEMS_STORE_GEM_ASSET } from "@/app/data/gemsStoreMockData";
import { formatRewardPoints, formatHeaderWalletBalance } from "@/lib/format";
import { useT } from "@/lib/i18n/I18nProvider";

/** การ์ดยอดเครดิต · พอยท์ — หัว /reward */
export function RewardHubSummaryCard({ pointsBalance }: { pointsBalance: number }) {
  const t = useT("rewards");
  const wallet = useMemberWallet();

  return (
    <aside
      className="rounded-[22px] surface p-4 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)]"
      aria-label={t("hub.summaryAria")}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs text-[var(--text-tertiary)]">{t("hub.totalCredits")}</p>
          <p className="mt-0.5 font-mono text-xl font-black text-display-accent sm:text-2xl">
            {wallet.data ? formatHeaderWalletBalance(wallet.data.amount) : "—"}
            <span className="ml-1 text-sm font-normal text-[var(--text-tertiary)]">฿</span>
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2 rounded-full border border-[var(--border-default)] bg-[color-mix(in_srgb,var(--bg-app)_60%,transparent)] px-2.5 py-1.5">
          <Image src={GEMS_STORE_GEM_ASSET} alt="" width={22} height={22} className="h-[22px] w-[22px] object-contain" />
          <span className="font-mono text-sm font-bold tabular-nums text-display-accent">
            {formatRewardPoints(wallet.rewards.feature ? wallet.rewards.data.gems : pointsBalance)}
          </span>
        </div>
      </div>
    </aside>
  );
}
