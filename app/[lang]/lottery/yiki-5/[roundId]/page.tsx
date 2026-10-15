"use client";

import React from "react";
import { useParams } from "next/navigation";
import { LotteryPlayPageShell } from "@/app/components/lottery/LotteryPlayPageShell";
import { LotteryYikiPlayBoard } from "@/app/components/lottery/LotteryYikiPlayBoard";
import { useT } from "@/lib/i18n/I18nProvider";

/** Step 3 — แทงหวยยี่กี 5 นาที */
export default function Yiki5PlayPage() {
  const t = useT("lottery");
  const urlParams = useParams();
  const roundId = (urlParams?.roundId as string) || "";

  return (
    <LotteryPlayPageShell
      title={t("markets.yiki5")}
      backHref="/lottery/yiki-5"
      mainClassName="yiki-page-main pb-0 lg:pb-4 lg:pt-0"
    >
      {({ onStepChange }) => (
        <LotteryYikiPlayBoard
          marketSlug="yiki-5"
          roundId={roundId}
          backHref="/lottery/yiki-5"
          onStepChange={onStepChange}
        />
      )}
    </LotteryPlayPageShell>
  );
}
