"use client";

import React, { useMemo } from "react";
import { useParams } from "next/navigation";
import { LotteryPlayPageShell } from "@/app/components/lottery/LotteryPlayPageShell";
import { ClassicBoard } from "../ClassicBoard";
import { LotteryBetResultDialog } from "@/app/components/lottery/LotteryBetResultDialog";
import { useThaiLottoBoard } from "@/app/hooks/api/lottery";
import { EmptyState, LoadingState } from "@/app/components/ui/StatusState";
import { getThaiLottoDrawByRoundId } from "@/app/data/lotteryRoundsMockData";
import { useThaiGovernmentBetSubmit } from "@/app/hooks/useLotteryBetSubmit";
import { useLotteryI18n } from "@/app/components/lottery/useLotteryI18n";

/**
 * Step 3 — แทงหวยรัฐบาลไทยตามรอบที่เลือก — ใช้ใน /lottery/thai-government/[roundId]
 */
export function ThaiGovernmentPlayPage() {
  const { t, roundLabel } = useLotteryI18n();
  const thaiBoard = useThaiLottoBoard().data;
  const urlParams = useParams();
  const roundId = (urlParams?.roundId as string) || "";
  const draw = useMemo(() => getThaiLottoDrawByRoundId(roundId), [roundId]);
  const betMeta = draw
    ? {
        drawLabel: roundLabel(draw.drawLabel),
        drawCloseAt: draw.closeAt,
        continuePlayHref: `/lottery/thai-government/${roundId}`,
      }
    : null;
  const { onSubmit, dialog, closeDialog, isSubmitting } = useThaiGovernmentBetSubmit(
    roundId,
    betMeta ?? { drawLabel: "", drawCloseAt: "", continuePlayHref: "/lottery/thai-government" },
  );

  return (
    <LotteryPlayPageShell
      title={t("markets.thaiGovernment")}
      backHref="/lottery/thai-government"
      mainClassName="mx-auto max-w-[var(--content-max)] lg:mx-0 lg:max-w-none"
    >
      {({ onStepChange }) =>
        draw && !thaiBoard ? (
          <LoadingState label={t("board.loading")} />
        ) : draw && thaiBoard ? (
          <>
            <ClassicBoard key={draw.id} closeAt={draw.closeAt} marketSlug="thai-government" title={t("markets.thaiGovernment")}
              types={thaiBoard.betTypes.map(type => ({ id: type.id, label: t(type.labelKey), rate: type.payoutRate, digits: type.digits }))}
              min={draw.minBet} max={draw.maxBet} backHref="/lottery/thai-government" onStepChange={onStepChange} busy={isSubmitting}
              onSubmit={rows => onSubmit(rows.map(r => ({ ...r, typeId: r.typeKey })))}/>
            <LotteryBetResultDialog state={dialog} onClose={closeDialog} />
          </>
        ) : (
          <EmptyState
            className="mt-4"
            variant="card"
            title={t("board.roundNotFoundTitle")}
            description={t("board.roundNotFoundOther")}
            primaryAction={{ label: t("board.viewAllRounds"), href: "/lottery/thai-government" }}
          />
        )
      }
    </LotteryPlayPageShell>
  );
}
