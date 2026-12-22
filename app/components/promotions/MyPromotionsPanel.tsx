"use client";

import React from "react";
import Link from "@/lib/i18n/navigation";
import { ChevronRight } from "lucide-react";
import type { MyPromotionItem, MyPromotionStatus } from "@/app/types/promotions";
import { useMemberPromotions } from "@/app/hooks/api/memberPromotions";
import { ResourceGate } from "@/app/components/ui/ResourceGate";
import { EmptyState } from "@/app/components/ui/StatusState";
import { promotionDetailHref } from "./promotionDetailHref";
import { useT } from "@/lib/i18n/I18nProvider";
import { useFormat } from "@/lib/i18n/useFormat";
import { formatBaht, formatLossRebateDateTime } from "@/lib/format";
import { cn } from "@/lib/utils";

/**
 * แท็บโปรโมชั่นของฉัน — โหลดจาก GET /api/promotions/mine
 */
export function MyPromotionsPanel() {
  const t = useT("promotions");
  const resource = useMemberPromotions();

  return (
    <ResourceGate resource={resource} loadingLabel={t("mine.loading")} errorTitle={t("mine.loadError")}>
      {(data) =>
        data.items.length === 0 ? (
          <EmptyState title={t("mine.emptyTitle")} description={t("mine.emptyDesc")} />
        ) : (
          <MyPromotionsList items={data.items} />
        )
      }
    </ResourceGate>
  );
}

function MyPromotionsList({ items }: { items: MyPromotionItem[] }) {
  const t = useT("promotions");
  const fmt = useFormat();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3 px-0.5">
        <h2 className="text-sm font-bold text-[var(--text-primary)] sm:text-[15px]">{t("mine.sectionTitle")}</h2>
        <span className="text-xs font-semibold text-[var(--text-secondary)] tabular-nums">
          {fmt.records(items.length)}
        </span>
      </div>

      <ul
        className="m-0 grid list-none grid-cols-1 gap-3 p-0 lg:grid-cols-3 lg:gap-4"
        aria-label={t("mine.listAria")}
      >
        {items.map((item) => (
          <li key={item.id} className="min-w-0">
            <MyPromotionCard item={item} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function MyPromotionCard({ item }: { item: MyPromotionItem }) {
  const t = useT("promotions");
  const statusLabel = statusLabelFor(item.status, t);

  return (
    <article className="promo-mine-card flex h-full flex-col">
      <div className="promo-mine-card__head">
        <h3 className="promo-mine-card__title">{item.title}</h3>
        <span className={cn("promo-mine-badge", `promo-mine-badge--${item.status}`)}>{statusLabel}</span>
      </div>

      <p className="promo-mine-card__dates">
        {t("mine.claimedAt", { at: formatLossRebateDateTime(item.claimedAt) })}
        <span className="mx-1.5 text-zinc-600" aria-hidden="true">•</span>
        {t("mine.expiresAt", { at: formatLossRebateDateTime(item.expiresAt) })}
      </p>

      <div className="promo-mine-card__metrics flex-1">
        <ProgressMetric
          label={t("mine.deposit")}
          current={item.deposit.current}
          target={item.deposit.target}
          variant="deposit"
        />
        <ProgressMetric
          label={t("mine.turnover")}
          current={item.turnover.current}
          target={item.turnover.target}
          variant="turnover"
        />
      </div>

      <Link href={promotionDetailHref(item.promotionId)} className="promo-mine-card__terms">
        <span>{t("mine.viewTerms")}</span>
        <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </Link>
    </article>
  );
}

function statusLabelFor(status: MyPromotionStatus, t: ReturnType<typeof useT<"promotions">>): string {
  if (status === "completed") return t("mine.status.completed");
  if (status === "expired") return t("mine.status.expired");
  return t("mine.status.active");
}

function ProgressMetric({
  label,
  current,
  target,
  variant,
}: {
  label: string;
  current: number;
  target: number;
  variant: "deposit" | "turnover";
}) {
  const t = useT("promotions");
  const pct = target > 0 ? Math.min(100, (current / target) * 100) : 0;
  const roundedPct = Math.round(pct);
  const complete = current >= target;
  const remaining = Math.max(0, target - current);

  return (
    <div className="promo-mine-metric min-w-0">
      <div className="promo-mine-metric__row">
        <span className="promo-mine-metric__label">{label}</span>
        <span className="promo-mine-metric__amount tabular-nums">
          {formatBaht(current)} / {formatBaht(target)}
        </span>
      </div>
      <div className="promo-mine-progress-track">
        <div
          className={cn(
            "promo-mine-progress-fill",
            variant === "deposit" ? "promo-mine-progress-fill--deposit" : "promo-mine-progress-fill--turnover",
            complete && "is-complete",
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="promo-mine-metric__foot tabular-nums">
        {complete
          ? `${roundedPct}%`
          : t("mine.progressRemaining", {
              percent: roundedPct,
              amount: formatBaht(remaining),
            })}
      </p>
    </div>
  );
}
