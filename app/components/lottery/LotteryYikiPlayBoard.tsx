"use client";

import React, { useMemo } from "react";
import { EmptyState } from "../ui/StatusState";
import { ClassicBoard } from "./ClassicBoard";
import { LotteryBetResultDialog } from "./LotteryBetResultDialog";
import { useYikiBoard } from "@/app/hooks/api/lottery";
import { LoadingState } from "../ui/StatusState";
import { snapshotMarket } from "@/lib/lottery/memberMarkets";
import { isMockMode } from "@/lib/api/mock";
import { lotteryPlayMarketMeta, resolveLotteryPlayRound } from "@/lib/lottery/resolvePlayRound";
import { useYikiStyleBetSubmit } from "@/app/hooks/useLotteryBetSubmit";
import { useLotteryI18n } from "./useLotteryI18n";

interface LotteryYikiPlayBoardProps {
  marketSlug: string;
  roundId: string;
  backHref: string;
  onStepChange: (step: "pick" | "price") => void;
}

/**
 * กระดานแทงยี่กี/หวยหุ้น — UI เดียวกับหวยรัฐบาล · resolve รอบจาก slug+id
 */
export function LotteryYikiPlayBoard({
  marketSlug,
  roundId,
  backHref,
  onStepChange,
}: LotteryYikiPlayBoardProps) {
  const { t, roundLabel } = useLotteryI18n();
  const yikiBoardResource = useYikiBoard();
  const yikiBoard = yikiBoardResource.data;
  const playRound = useMemo(
    () => {
      const row = resolveLotteryPlayRound(marketSlug, roundId);
      const market = snapshotMarket(marketSlug, new Date());
      if (!row || !isMockMode() || !market.closeAt || market.round !== roundId) return row;
      return { ...row, closeAt: market.closeAt };
    },
    [marketSlug, roundId],
  );
  const marketMeta = useMemo(() => lotteryPlayMarketMeta(marketSlug), [marketSlug]);
  const round = playRound
    ? { id: playRound.id, label: playRound.label, closeAt: playRound.closeAt }
    : null;

  const betMeta = playRound
    ? {
        drawLabel: roundLabel(playRound.label),
        drawCloseAt: playRound.closeAt,
        continuePlayHref: `${backHref}/${roundId}`,
      }
    : { drawLabel: "", drawCloseAt: "", continuePlayHref: backHref };

  const { onSubmit, dialog, closeDialog, isSubmitting } = useYikiStyleBetSubmit(
    marketSlug,
    roundId,
    betMeta,
  );

  if (!round) {
    return (
      <EmptyState
        className="mt-4"
        variant="card"
        title={t("board.roundNotFoundTitle")}
        description={t("board.roundNotFoundNext")}
      />
    );
  }

  if (!yikiBoard) {
    return <LoadingState label={t("board.loading")} />;
  }

  return (
    <>
      <ClassicBoard key={round.id} closeAt={round.closeAt} marketSlug={marketSlug} title={t(marketMeta.titleKey)}
        types={Object.values(yikiBoard.settlement).map(type => ({
          id: type.id, label: t(type.labelKey), rate: type.payoutRate,
          digits: yikiBoard.betTypes.find(b => b.settlementTypeIds.includes(type.id))?.digits ?? 3,
        }))}
        backHref={backHref} onStepChange={onStepChange} busy={isSubmitting}
        onSubmit={rows => onSubmit(rows.map(r => ({ ...r, settlementTypeId: r.typeKey })))}/>
      <LotteryBetResultDialog state={dialog} onClose={closeDialog} />
    </>
  );
}
