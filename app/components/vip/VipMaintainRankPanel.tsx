"use client";

import React from "react";
import type { VipRankId } from "@/app/types/vip";
import {
  getVipMaintainState,
  getVipPreviousRankId,
  getVipRankDisplayNumber,
} from "@/app/data/vipMockData";
import { cn } from "@/lib/utils";
import { formatVipAmount } from "@/lib/format";
import { useT } from "@/lib/i18n/I18nProvider";

interface VipMaintainRankPanelProps {
  /** ต้องเป็นแรงค์ปัจจุบันของผู้เล่นเท่านั้น */
  activeRankId: VipRankId;
}

/**
 * กล่องรักษาระดับ VIP — แสดงใน VipModal แท็บระดับของฉัน (แรงค์ปัจจุบัน)
 */
export function VipMaintainRankPanel({ activeRankId }: VipMaintainRankPanelProps) {
  const t = useT("vip");
  const maintain = getVipMaintainState(activeRankId);
  if (!maintain) return null;

  const previousRankId = getVipPreviousRankId(activeRankId);

  return (
    <section className="vip-panel-card vip-maintain-rank-panel vip-maintain-rank-panel--flat vip-maintain-rank-panel--desktop-stretch">
      <div className="flex items-start justify-between gap-2">
        <h3 className="vip-panel-card__title">{t("maintain.title")}</h3>
        <span className="vip-maintain-rank-panel__days shrink-0 text-xs sm:text-sm tabular-nums">
          {maintain.daysRemaining} {t("maintain.daysRemaining")}
        </span>
      </div>
      <p className="vip-maintain-rank-panel__subtitle mt-1">
        {previousRankId != null
          ? t("maintain.subtitleWithDowngrade", { level: getVipRankDisplayNumber(previousRankId) })
          : t("progress.bothRequired")}
      </p>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4">
        <MaintainMetric
          label={t("progress.deposit")}
          iconKind="deposit"
          progress={maintain.depositProgress}
          target={maintain.depositTarget}
        />
        <MaintainMetric
          label={t("progress.turnover")}
          iconKind="turnover"
          progress={maintain.turnoverProgress}
          target={maintain.turnoverTarget}
        />
      </div>
    </section>
  );
}

function MaintainMetric({
  label,
  iconKind,
  progress,
  target,
}: {
  label: string;
  iconKind: "deposit" | "turnover";
  progress: number;
  target: number;
}) {
  const t = useT("vip");
  const pct = target > 0 ? Math.min(100, (progress / target) * 100) : 0;
  const complete = progress >= target;
  const remaining = Math.max(0, target - progress);

  return (
    <div className="vip-maintain-metric min-w-0">
      <div className="vip-metric-head">
        <div className="vip-metric-head__label">
          {iconKind === "deposit" ? (
            <WalletMiniIcon className="vip-level-up-card__icon h-4 w-4 shrink-0" />
          ) : (
            <TurnoverMiniIcon className="vip-level-up-card__icon h-4 w-4 shrink-0" />
          )}
          <span className="vip-level-up-card__label text-sm font-semibold">{label}</span>
        </div>
        <p className="vip-metric-head__amount">
          {formatVipAmount(progress)} / {formatVipAmount(target)}
        </p>
      </div>
      <div className="vip-progress-track mt-1.5">
        <div
          className={cn(
            "vip-progress-fill",
            iconKind === "deposit"
              ? "vip-progress-fill--deposit"
              : "vip-progress-fill--turnover vip-progress-fill--maintain-turnover",
            complete && "is-complete",
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className={cn("vip-metric-footnote", complete && "is-complete")}>
        {complete ? `✓ ${t("progress.complete")}` : t("progress.remaining", { amount: formatVipAmount(remaining) })}
      </p>
    </div>
  );
}

function WalletMiniIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
      <path d="M4 8.5V17a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-1.5H6a2 2 0 0 1-2-2v-1.5Z" strokeLinejoin="round" />
      <path d="M19 13.5h1.5a1.5 1.5 0 1 0 0-3H19" strokeLinecap="round" />
    </svg>
  );
}

function TurnoverMiniIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
      <path d="M4 18V6M4 18h16M4 18l4-4M20 6v12M20 6H4M20 6l-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
