"use client";

import React from "react";
import Image from "next/image";
import { GEMS_STORE_GEM_ASSET } from "@/app/data/gemsStoreMockData";
import { cn } from "@/lib/utils";
import { formatRewardPoints } from "@/lib/format";
import { useT } from "@/lib/i18n/I18nProvider";

/** กระดานแลกรางวัล (ปิดใช้งาน · Coming soon) — ใช้ร่วม Lucky Box / Redeem Card; children = ส่วนภาพรางวัล */
export function RewardRedeemBoard({
  heading,
  pointsBalance,
  drawCost,
  comingSoonLabel,
  children,
  className,
}: {
  heading: string;
  pointsBalance: number;
  drawCost: number;
  comingSoonLabel: string;
  children: React.ReactNode;
  className?: string;
}) {
  const t = useT("rewards");
  return (
    <section
      className={cn(
        "relative overflow-hidden rounded-[22px] bg-gradient-to-b from-[#2a1a4a] to-[#121a24] p-4 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)]",
        className,
      )}
      aria-label={heading}
      aria-disabled="true"
    >
      <span
        role="status"
        className="absolute right-3 top-3 z-10 rounded-full border border-[var(--border-default)] bg-black/60 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[var(--text-tertiary)]"
      >
        {comingSoonLabel}
      </span>

      <div className="pointer-events-none flex select-none flex-col items-center gap-4 opacity-80">
        <header className="text-center">
          <h2 className="text-xl font-black text-display-accent">{heading}</h2>
          <p className="mt-1 flex items-center justify-center gap-1 text-xs text-[var(--text-tertiary)]">
            <Image src={GEMS_STORE_GEM_ASSET} alt="" width={14} height={14} className="h-3.5 w-3.5 object-contain" />
            {t("redeemBoard.subtitle")}
          </p>
        </header>

        <div className="text-center">
          <p className="text-xs text-[var(--text-tertiary)]">{t("redeemBoard.pointsLabel")}</p>
          <p className="mt-0.5 flex items-center justify-center gap-2 font-mono text-2xl font-black text-white">
            <Image src={GEMS_STORE_GEM_ASSET} alt="" width={28} height={28} className="h-7 w-7 object-contain" />
            <span className="tabular-nums">{formatRewardPoints(pointsBalance)}</span>
          </p>
        </div>

        {children}

        <p className="text-sm text-[var(--text-tertiary)]">{t("redeemBoard.drawCost", { cost: drawCost })}</p>

        <div className="flex w-full flex-col items-center gap-1">
          <button
            type="button"
            disabled
            className="h-12 w-full rounded-[var(--radius-panel)] border border-[var(--border-default)] bg-[#18212c] text-sm font-bold text-[var(--text-tertiary)] opacity-60"
          >
            {t("redeemBoard.startDraw")}
          </button>
          <span className="text-[11px] text-[var(--text-tertiary)]">{comingSoonLabel}</span>
        </div>

        <p className="text-[11px] text-[var(--text-tertiary)]">
          {comingSoonLabel} · {t("redeemBoard.history")}
        </p>
      </div>
    </section>
  );
}
