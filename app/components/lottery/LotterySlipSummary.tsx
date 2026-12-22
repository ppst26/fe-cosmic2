"use client";

import { rejectedSlip } from "@/lib/lottery/memberSlips";

import React from "react";
import { lotteryPlayMarketMeta } from "@/lib/lottery/resolvePlayRound";
import { lotteryRulesHref } from "@/lib/lottery/rules";
import { LotteryMarketIcon } from "./LotteryMarketIcon";
import { useToast } from "@/context/ToastContext";
import Link from "@/lib/i18n/navigation";
import type { LotterySlipLine, LotterySubmittedSlip } from "@/app/types/lotterySlip";
import type { LotteryMessageKey } from "@/app/types/lottery";
import { formatBaht, formatLotteryDigitsDisplay } from "./lotteryUtils";
import { useLotteryI18n } from "./useLotteryI18n";
import { CopyIcon } from "../ui/Icons";
import { COSMIC_BTN_PRIMARY } from "../ui/cosmicButtonClasses";
import { signedMoneyValueClass, valueClass } from "@/lib/semanticValue";
import { formatSignedBaht, slipStatusKey } from "./LotterySlipCard";

interface LotterySlipSummaryProps {
  slip: LotterySubmittedSlip;
  continuePlayHref?: string;
}

function groupSlipLines(lines: LotterySlipLine[]) {
  const groups: { typeLabelKey: LotteryMessageKey; items: LotterySlipLine[] }[] = [];
  const indexByLabel = new Map<LotteryMessageKey, number>();

  for (const line of lines) {
    const existing = indexByLabel.get(line.typeLabelKey);
    if (existing === undefined) {
      indexByLabel.set(line.typeLabelKey, groups.length);
      groups.push({ typeLabelKey: line.typeLabelKey, items: [line] });
    } else {
      groups[existing].items.push(line);
    }
  }

  return groups;
}

/**
 * สรุปโพยหลังส่งแทง — อ้างอิง UI โพยทอง (หัวงวด · รายการแยกประเภท · ยอดรวม · แทงต่อ)
 * โพยที่สรุปผลแล้ว: แสดงสถานะ · เวลาสรุปผล · ผลรายบรรทัด (เงินรางวัล) · ได้/เสียสุทธิ
 */
export function LotterySlipSummary({ slip, continuePlayHref }: LotterySlipSummaryProps) {
  const { showToast } = useToast();
  const { t, dateTime, locale } = useLotteryI18n();
  const groups = groupSlipLines(slip.lines);
  const playHref = continuePlayHref ?? slip.continuePlayHref;
  const drawSchedule = dateTime(slip.drawAt);
  const purchasedLabel = dateTime(slip.purchasedAt);
  const isSettled = slip.status !== "submitted";
  const statusKey = slipStatusKey(slip, new Date());

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(slip.shortId);
      showToast(t("summary.copied"), "success", 2500);
    } catch {
      showToast(t("summary.copyFailed"), "error");
    }
  };

  const en = locale === "en";
  const meta = lotteryPlayMarketMeta(slip.market);
  const headings = isSettled ? en ? ["Number","Stake","Rate","Result","Draw"] : ["เลข","แทง","จ่าย","ผล","เลขออก"]
    : en ? ["Number","Stake","Rate","To win"] : ["เลข","แทง","จ่าย","ถูกได้"];
  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-3 py-3" aria-label={t("summary.aria")}>
      <header className="rounded-[var(--radius-panel)] bg-[image:var(--page-card-gradient)] p-3">
        <div className="flex items-center justify-between gap-2 text-sm">
          <Link href="/lottery/slips">{en ? "Back" : "ย้อนกลับ"}</Link>
          <Link className="underline" href={lotteryRulesHref(slip.market)}>{en ? "Rules" : "กติกา"}</Link>
        </div>
        <div className="my-2 flex items-center gap-2">
          <LotteryMarketIcon marketSlug={slip.market} size="sm" fallbackLabel={meta.flagLabel} fallbackTone={meta.flagTone}/>
          <h1 className="flex-1 text-base! font-bold">{t(meta.titleKey)}</h1>
          <span className={valueClass(statusKey === "won" ? "success" : statusKey === "waitingSettle" ? "warning" : "neutral")}>
            {rejectedSlip(slip) ? en ? "Rejected" : "ถูกปฏิเสธ" : t(`slips.status.${statusKey}`)}
          </span>
        </div>
        <button onClick={handleCopyId} aria-label={t("summary.copyAria")} className="inline-flex items-center gap-2 text-sm">
          {t("summary.slipId", { id: slip.shortId })}<CopyIcon className="size-4"/>
        </button>
        <div className="my-3 grid grid-cols-2 rounded-xl bg-[var(--surface-1)] p-3 text-sm">
          <div>{en ? "Stake" : "ยอดแทง"} · {t("slip.itemCount",{count:slip.lines.length})}
            <strong className="block text-xl">{formatBaht(slip.totalStake)}</strong>
          </div>
          <div className="text-right">{isSettled ? en ? "Net" : "ได้ / เสีย" : en ? "Result" : "ผลรางวัล"}
            {slip.winLoss === null ? <strong className="block">–</strong> :
              <strong className={signedMoneyValueClass(slip.winLoss,"block text-xl")}>{formatSignedBaht(slip.winLoss)}</strong>}
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-2 text-sm">
          <div><dt>{en ? "Draw" : "งวด"}</dt><dd>{drawSchedule}</dd></div>
          <div className="text-right"><dt>{en ? "Purchased" : "ซื้อเมื่อ"}</dt><dd>{purchasedLabel}</dd></div>
        </dl>
        {slip.note?.trim() && <p>{t("summary.note",{note:slip.note})}</p>}
      </header>
      <div className="overflow-x-auto rounded-[var(--radius-panel)] border border-[var(--border-subtle)] bg-[var(--surface-2)]">
        <table className="w-full text-center text-sm tabular-nums">
          <thead><tr>{headings.map(label => <th key={label} scope="col" className="h-10">{label}</th>)}</tr></thead>
          {groups.map(group => <tbody key={group.typeLabelKey}>
            <tr><th scope="rowgroup" colSpan={headings.length} className="bg-[var(--surface-3)] px-3 py-2 text-left">
              {t(group.typeLabelKey)} <small>{t("slip.itemCount",{count:group.items.length})}</small>
            </th></tr>
            {group.items.map((line,i) => <tr key={i} className="h-10 border-b border-[var(--border-subtle)]">
              <td className="font-bold">{formatLotteryDigitsDisplay(line.number)}</td>
              <td>{formatBaht(line.amount)}</td><td>x{line.payoutRate}</td>
              {isSettled ? <>
                <td>{line.won ? formatBaht(line.payout ?? line.potentialWin) : line.won === false ? en ? "Lost" : "ไม่ถูก" : "—"}</td>
                <td>—</td>
              </> : <td>{formatBaht(line.potentialWin)}</td>}
            </tr>)}
          </tbody>)}
        </table>
      </div>
      <div className="grid grid-cols-[2fr_3fr] gap-2">
        <Link
          href="/lottery/slips"
          className="lottery-slip-summary__back grid place-items-center px-3 text-center no-underline"
        >
          {t("summary.allSlips")}
        </Link>
        <Link
          href={playHref}
          className={`${COSMIC_BTN_PRIMARY} cosmic-cta-primary--lg lottery-slip-summary__continue px-3 text-center no-underline`}
        >
          {t("summary.continue")}
        </Link>
      </div>
    </article>
  );
}
