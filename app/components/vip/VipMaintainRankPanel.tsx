"use client";

import React from "react";
import type { VipRankId } from "@/app/types/vip";
import {
  formatVipAmount,
  getVipMaintainState,
  getVipRankTier,
  VIP_RANK_TIERS,
} from "@/app/data/vipMockData";
import { cn } from "@/lib/utils";

interface VipMaintainRankPanelProps {
  /** ต้องเป็นแรงค์ปัจจุบันของผู้เล่นเท่านั้น */
  activeRankId: VipRankId;
}

/**
 * กล่องรักษาระดับ VIP — แสดงใน VipModal แท็บระดับของฉัน (แรงค์ปัจจุบัน)
 */
export function VipMaintainRankPanel({ activeRankId }: VipMaintainRankPanelProps) {
  const maintain = getVipMaintainState(activeRankId);
  if (!maintain) return null;

  const tier = getVipRankTier(activeRankId);
  const tierIndex = VIP_RANK_TIERS.findIndex((t) => t.id === activeRankId);
  const dropTier = tierIndex > 0 ? VIP_RANK_TIERS[tierIndex - 1] : null;

  return (
    <section className="vip-panel-card vip-maintain-rank-panel vip-maintain-rank-panel--flat vip-maintain-rank-panel--desktop-stretch">
      <div className="flex items-start justify-between gap-2">
        <h3 className="vip-panel-card__title">รักษาระดับ VIP</h3>
        <span className="vip-maintain-rank-panel__days shrink-0 text-xs sm:text-sm tabular-nums">
          {maintain.daysRemaining} วันคงเหลือ
        </span>
      </div>
      <p className="vip-maintain-rank-panel__subtitle mt-1">
        {dropTier
          ? `ต้องครบทั้งคู่ ไม่เช่นนั้นลดเป็น ${dropTier.label}`
          : `ทำครบทั้งสองเงื่อนไขเพื่อรักษาระดับ ${tier.label}`}
      </p>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4">
        <MaintainMetric
          label="ฝาก"
          iconKind="deposit"
          progress={maintain.depositProgress}
          target={maintain.depositTarget}
        />
        <MaintainMetric
          label="เทิร์น"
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
        {complete ? "✓ ครบแล้ว" : `ขาดอีก ${formatVipAmount(remaining)}`}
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
