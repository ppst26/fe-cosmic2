"use client";

import React from "react";
import Image from "next/image";
import { GEMS_STORE_GEM_ASSET } from "@/app/data/gemsStoreMockData";
import { cn } from "@/lib/utils";
import { formatRewardPoints } from "@/lib/format";
import { useT } from "@/lib/i18n/I18nProvider";

/** แถบยอดพอยท์คงเหลือ — ใช้ซ้ำในหน้าย่อย /reward/* */
export function RewardPointsBar({ pointsBalance, className }: { pointsBalance: number; className?: string }) {
  const t = useT("rewards");
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 rounded-[22px] bg-[#161616] px-4 py-3 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)]",
        className,
      )}
    >
      <p className="text-sm text-[var(--text-tertiary)]">{t("hub.pointsBalance")}</p>
      <p className="flex items-center gap-2 font-mono text-lg font-black text-display-accent">
        <Image src={GEMS_STORE_GEM_ASSET} alt="" width={24} height={24} className="h-6 w-6 object-contain" />
        <span className="tabular-nums">{formatRewardPoints(pointsBalance)}</span>
      </p>
    </div>
  );
}
