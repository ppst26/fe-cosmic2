"use client";

import React from "react";
import type { MyPromotionItem } from "@/app/types/promotions";
import { useMemberPromotions } from "@/app/hooks/api/memberPromotions";
import { ResourceGate } from "@/app/components/ui/ResourceGate";
import { EmptyState } from "@/app/components/ui/StatusState";
import { useT } from "@/lib/i18n/I18nProvider";
import { formatBaht, formatLossRebateDateTime } from "@/lib/format";
import { cn } from "@/lib/utils";

/**
 * โปรโมชั่นของฉันในแท็บ "โปรโมชั่น" ของ WalletModal — ข้อมูลเดียวกับหน้า /promotions (GET /api/promotions/mine)
 * แสดงต่อโปร: ชื่อ · สถานะ · วันที่รับ/หมดอายุ · ยอดฝาก · ยอดเทิร์นที่ต้องทำ/ปัจจุบัน/ที่เหลือ
 */
export function WalletMyPromotions() {
  const t = useT("promotions");
  const resource = useMemberPromotions();

  return (
    <ResourceGate resource={resource} loadingLabel={t("mine.loading")} errorTitle={t("mine.loadError")}>
      {(data) =>
        data.items.length === 0 ? (
          <EmptyState title={t("mine.emptyTitle")} description={t("mine.emptyDesc")} />
        ) : (
          <div className="space-y-3">
            {data.items.map((item) => (
              <WalletPromotionCard key={item.id} item={item} />
            ))}
            <p className="pt-1 text-center text-[10px] font-medium text-zinc-400">
              &gt;&gt;หมายเหตุ : นับเป็นจำนวนครั้งที่เดิมพัน&lt;&lt;
            </p>
          </div>
        )
      }
    </ResourceGate>
  );
}

function WalletPromotionCard({ item }: { item: MyPromotionItem }) {
  const t = useT("promotions");
  const turnoverRemaining = Math.max(0, item.turnover.target - item.turnover.current);
  const statusLabel =
    item.status === "completed"
      ? t("mine.status.completed")
      : item.status === "expired"
        ? t("mine.status.expired")
        : t("mine.status.active");

  return (
    <article className="wallet-surface-card space-y-2 border-0 bg-[var(--bg-surface)]">
      <div className="flex items-center justify-between gap-2 text-xs font-bold">
        <span className="min-w-0 truncate text-white">{item.title}</span>
        <span
          className={cn(
            "shrink-0 font-semibold",
            item.status === "active" ? "text-emerald-400" : "text-zinc-300",
          )}
        >
          {statusLabel}
        </span>
      </div>

      <p className="text-[10px] text-zinc-400">
        {t("mine.claimedAt", { at: formatLossRebateDateTime(item.claimedAt) })}
        <span className="mx-1.5" aria-hidden="true">•</span>
        {t("mine.expiresAt", { at: formatLossRebateDateTime(item.expiresAt) })}
      </p>

      <div className="space-y-2 pt-1 text-xs">
        <Row label="ยอดฝาก" value={`${formatBaht(item.deposit.current)} / ${formatBaht(item.deposit.target)}`} info />
        <Row label="ยอดเทิร์นที่ต้องทำ" value={formatBaht(item.turnover.target)} />
        <Row
          label="ยอดเทิร์นปัจจุบัน"
          value={`${formatBaht(item.turnover.current)} / ${formatBaht(item.turnover.target)}`}
          info
          strong
        />
        <Row label="ต้องทำเทิร์นอีก" value={formatBaht(turnoverRemaining)} />
      </div>
    </article>
  );
}

function Row({ label, value, info, strong }: { label: string; value: string; info?: boolean; strong?: boolean }) {
  return (
    <div className="flex items-center justify-between text-zinc-400">
      <span className={strong ? "font-bold text-zinc-300" : undefined}>{label}</span>
      <span className={cn("font-mono font-bold", info ? "cosmic-value cosmic-value--info" : "text-white")}>{value}</span>
    </div>
  );
}
