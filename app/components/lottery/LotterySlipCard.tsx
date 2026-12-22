"use client";

import { rejectedSlip } from "@/lib/lottery/memberSlips";

import React from "react";
import Link, { useLocale } from "@/lib/i18n/navigation";
import type { LotterySubmittedSlip } from "@/app/types/lotterySlip";
import { slipPendingState } from "@/lib/lottery/slipFilters";
import { lotteryPlayMarketMeta } from "@/lib/lottery/resolvePlayRound";
import { signedMoneyValueClass, valueClass, type ValueRole } from "@/lib/semanticValue";
import { LotteryMarketIcon } from "./LotteryMarketIcon";
import { formatBaht } from "./lotteryUtils";
import { useLotteryI18n } from "./useLotteryI18n";

/** ป้ายสถานะของโพย — pending แยก "รอออกผล" / "รอสรุปผล" · history ตามผล */
export type SlipStatusKey = "waitingDraw" | "waitingSettle" | "won" | "lost" | "void";

const STATUS_ROLE: Record<SlipStatusKey, ValueRole> = {
  waitingDraw: "neutral",
  waitingSettle: "warning",
  won: "success",
  lost: "muted",
  void: "neutral",
};

export function slipStatusKey(slip: LotterySubmittedSlip, now: Date): SlipStatusKey {
  return slip.status === "submitted" ? slipPendingState(slip, now) : slip.status;
}

/** เงินได้/เสียแบบมีเครื่องหมาย เช่น +฿1,800 · −฿100 · ฿0 */
export function formatSignedBaht(value: number): string {
  if (value === 0) return formatBaht(0);
  return `${value > 0 ? "+" : "−"}${formatBaht(Math.abs(value))}`;
}

/**
 * การ์ดโพยในรายการ (/lottery/slips) — ตลาด · ป้ายสถานะ · งวด · เวลาออกผล/สรุปผล · จำนวนรายการ · เดิมพัน · ได้/เสีย
 * กดไปหน้ารายละเอียด /lottery/slips/[id]
 */
export function LotterySlipCard({ slip, now }: { slip: LotterySubmittedSlip; now: Date }) {
  const { t, dateTime } = useLotteryI18n();
  const en = useLocale() === "en";
  const meta = lotteryPlayMarketMeta(slip.market);
  const status = slipStatusKey(slip, now);
  const isSettled = slip.status !== "submitted";

  return (
    <Link
      href={`/lottery/slips/${slip.id}`}
      className="lottery-slips-list__card flex min-h-41 flex-col justify-between gap-2 px-4 py-[0.85rem]"
    >
      <div className="flex items-center gap-2.5">
        <LotteryMarketIcon
          marketSlug={slip.market}
          size="sm"
          fallbackLabel={meta.flagLabel}
          fallbackTone={meta.flagTone}
          className="!h-9 !w-9"
        />
        <div className="min-w-0 flex-1">
          <p className="lottery-slips-list__id m-0 truncate">{t(meta.titleKey)}</p>
          <p className="lottery-slips-list__meta m-0 truncate">{en ? "Draw " : "งวด "}{dateTime(slip.drawAt)}</p>
        </div>
        <span className={valueClass(STATUS_ROLE[status], "shrink-0 rounded-full bg-[var(--surface-4)] px-2 py-1 text-xs font-bold")}>
          {rejectedSlip(slip) ? (en ? "Rejected" : "ถูกปฏิเสธ") : slip.status === "submitted" && !en ? "รอตรวจสอบ" : t(`slips.status.${status}`)}
        </span>
      </div>


      <dl className="lotto-split">
        <div><dt>{en ? "Stake" : "ยอดแทง"}</dt><dd className="text-lg font-bold">{formatBaht(slip.totalStake)}</dd></div>
        <div className="text-center"><dt>{isSettled ? en ? "Net" : "ได้ / เสีย" : en ? "Result" : "ผลรางวัล"}</dt>
          {isSettled && slip.winLoss !== null ? <dd className={signedMoneyValueClass(slip.winLoss,"text-lg font-bold")}>{formatSignedBaht(slip.winLoss)}</dd>
            : <dd>{isSettled ? "–" : en ? "Awaiting result" : "รอผล"}</dd>}
        </div>
      </dl>
      <div className="lottery-slips-list__meta flex items-center justify-between gap-2">
        <span>{en ? "Purchased" : "ซื้อ"} {dateTime(slip.purchasedAt)}</span>
        <span className="font-bold text-[var(--t-active)]">#{slip.shortId.replace(/^#/, "")}</span>
      </div>
    </Link>
  );
}
