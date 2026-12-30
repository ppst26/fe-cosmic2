"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, Copy } from "lucide-react";
import Link from "@/lib/i18n/navigation";
import { useToast } from "@/context/ToastContext";
import { useBottomNavClearance } from "@/app/hooks/useBottomNavClearance";
import type { LotterySlipLine, LotterySubmittedSlip } from "@/app/types/lotterySlip";
import { lotteryPlayMarketMeta } from "@/lib/lottery/resolvePlayRound";
import { lotteryRulesHref } from "@/lib/lottery/rules";
import { LotteryMarketIcon } from "./LotteryMarketIcon";
import { formatBaht, formatLotteryDigitsDisplay } from "./lotteryUtils";
import { useLotteryI18n } from "./useLotteryI18n";
import { formatSignedBaht, SlipStatusBadge } from "./LotterySlipCard";
import "./slip-receipt.css";

interface LotterySlipSummaryProps {
  slip: LotterySubmittedSlip;
  continuePlayHref?: string;
}

function groupSlipLines(lines: LotterySlipLine[]) {
  const groups = new Map<string, LotterySlipLine[]>();
  for (const line of lines) {
    const group = groups.get(line.typeKey);
    if (group) group.push(line);
    else groups.set(line.typeKey, [line]);
  }
  return Array.from(groups.values());
}

function DrawCountdown({ drawAt }: { drawAt: string }) {
  const { t, countdown, locale } = useLotteryI18n();
  const [now, setNow] = useState(() => Date.now());
  const end = Date.parse(drawAt);
  useEffect(() => {
    if (!(end > Date.now())) return;
    const timer = window.setInterval(() => {
      const time = Date.now();
      setNow(time);
      if (time >= end) window.clearInterval(timer);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [end]);
  const remaining = end - now;
  const days = Math.floor(remaining / 86400000);
  const en = locale === "en";
  return <div>
    <dt>{remaining > 0 ? (en ? "Draw in" : "ออกผลใน") : (en ? "Result" : "ผลรางวัล")}</dt>
    <dd>{days > 0 ? t("hub.daysLeft", { count: days }) : remaining > 0 ? countdown(remaining) : (en ? "Pending" : "รอผล")}</dd>
  </div>;
}

export function LotterySlipSummary({ slip, continuePlayHref }: LotterySlipSummaryProps) {
  const { showToast } = useToast();
  const { t, dateTime, locale } = useLotteryI18n();
  const clearance = useBottomNavClearance('nav.cm2-dock, nav.fixed[aria-label="เมนูหลัก"]');
  const en = locale === "en";
  const meta = lotteryPlayMarketMeta(slip.market);
  const groups = groupSlipLines(slip.lines);
  const playHref = continuePlayHref ?? slip.continuePlayHref;
  const pending = slip.status === "submitted";
  const shortId = slip.shortId.replace(/^#/, "");
  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(shortId);
      showToast(t("summary.copied"), "success", 2500);
    } catch {
      showToast(t("summary.copyFailed"), "error");
    }
  };

  return (
    <article className="slip-receipt" aria-label={t("summary.aria")}>
      <header className="slip-receipt__bar">
        <Link href="/lottery/slips" aria-label={en ? "Back to slips" : "กลับไปหน้าโพยหวย"}><ArrowLeft size={19} /></Link>
        <h1>
          <LotteryMarketIcon marketSlug={slip.market} size="sm" className="size-7!" fallbackLabel={meta.flagLabel} fallbackTone={meta.flagTone} />
          <span>{t(meta.titleKey)}</span>
        </h1>
        <Link href={lotteryRulesHref(slip.market)}>{en ? "Rules" : "กติกา"}</Link>
      </header>
      <section className="slip-receipt__overview">
        <div className="slip-receipt__reference">
          <SlipStatusBadge slip={slip} />
          <button type="button" onClick={handleCopyId} aria-label={t("summary.copyAria")}>
            {t("summary.slipId", { id: shortId })}<Copy size={16} />
          </button>
        </div>
        <dl className="slip-receipt__totals">
          <div>
            <dt>{en ? "Stake" : "ยอดแทง"} · {t("slip.itemCount", { count: slip.lines.length })}</dt>
            <dd>{formatBaht(slip.totalStake)}</dd>
          </div>
          {pending ? <DrawCountdown drawAt={slip.drawAt} /> : <div>
            <dt>{en ? "Net" : "ได้ / เสีย"}</dt>
            <dd data-value={Math.sign(slip.winLoss ?? 0)}>{slip.winLoss == null ? "—" : formatSignedBaht(slip.winLoss)}</dd>
          </div>}
        </dl>
        <dl className="slip-receipt__dates">
          <dt>{en ? "Draw" : "งวด"}</dt><dd>{dateTime(slip.drawAt)}</dd>
          <dt>{en ? "Purchased" : "ซื้อเมื่อ"}</dt><dd>{dateTime(slip.purchasedAt)}</dd>
          {slip.settledAt && <><dt>{en ? "Settled" : "สรุปผลเมื่อ"}</dt><dd>{dateTime(slip.settledAt)}</dd></>}
        </dl>
        {slip.note?.trim() && <p>{t("summary.note", { note: slip.note })}</p>}
      </section>
      <div className="slip-receipt__lines">
        <table aria-label={t("slip.itemCount", { count: slip.lines.length })}>
          <thead><tr>
            <th scope="col">{en ? "Number" : "เลข"}</th>
            <th scope="col">{en ? "Stake" : "แทง"}</th>
            <th scope="col">{en ? "Rate" : "จ่าย"}</th>
            <th scope="col">{pending ? (en ? "To win" : "ถูกได้") : (en ? "Result" : "ผล")}</th>
          </tr></thead>
          {groups.map(group => <tbody key={group[0].typeKey}>
            <tr><th scope="rowgroup" colSpan={4}>
              {t(group[0].typeLabelKey)} <span>{t("slip.itemCount", { count: group.length })}</span>
            </th></tr>
            {group.map((line, i) => <tr key={i}>
              <td>{formatLotteryDigitsDisplay(line.number)}</td>
              <td>{formatBaht(line.amount)}</td>
              <td>×{line.payoutRate}</td>
              <td>{pending ? formatBaht(line.potentialWin) : line.won ? formatBaht(line.payout ?? line.potentialWin)
                : line.won === false ? (en ? "Lost" : "ไม่ถูก") : "—"}</td>
            </tr>)}
          </tbody>)}
        </table>
      </div>
      <div className="slip-receipt__actions" style={{ bottom: clearance }}>
        <Link href="/lottery/slips">{t("summary.allSlips")}</Link>
        <Link href={playHref}>{t("summary.continue")}</Link>
      </div>
    </article>
  );
}
