import React from "react";
import type { LotteryFlagTone } from "@/app/types/lottery";
import type { YikiRound } from "@/app/types/yiki";
import { LotteryCountdown } from "../LotteryFlagOrb";
import { LotteryMarketIcon } from "../LotteryMarketIcon";
import { useLotteryI18n } from "../useLotteryI18n";

interface YikiRoundStripProps {
  round: YikiRound;
  remainingMs: number | null;
  /** ตราตลาด — ค่าเริ่มต้นเป็นยี่กี (YK/gold) หน้าตลาดหวยหุ้นอื่นส่งธงของตัวเองมาแทน */
  flagLabel?: string;
  flagTone?: LotteryFlagTone;
  marketSlug?: string;
}

/**
 * แถบงวดแบบกระชับ — งวดปัจจุบัน + นับถอยหลังปิดรับ
 * ใช้ใน YikiBetBoard (board เป็นเจ้าของ timer; null = ยังไม่ mount) — ใช้ร่วมกันทั้งยี่กีและหวยหุ้นตลาดอื่น
 */
export function YikiRoundStrip({
  round,
  remainingMs,
  flagLabel = "YK",
  flagTone = "gold",
  marketSlug,
}: YikiRoundStripProps) {
  const { t, roundLabel, countdown } = useLotteryI18n();
  return (
    <section
      className="yiki-round-strip flex flex-wrap items-center gap-3 px-4 py-3"
      aria-label={t("draw.aria")}
    >
      <LotteryMarketIcon
        marketSlug={marketSlug}
        size="sm"
        priority
        fallbackLabel={flagLabel}
        fallbackTone={flagTone}
      />
      <span className="yiki-round-strip__label flex-1 min-w-0">{roundLabel(round.label)}</span>
      <span className="yiki-round-strip__close flex flex-col items-end gap-[0.2rem]">
        <span className="yiki-round-strip__close-label">{t("status.closesIn")}</span>
        <LotteryCountdown label={remainingMs === null ? "--:--" : countdown(remainingMs)} />
      </span>
    </section>
  );
}
