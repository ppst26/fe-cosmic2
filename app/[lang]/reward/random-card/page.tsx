"use client";

import React from "react";
import { RewardPageShell } from "@/app/components/reward/RewardPageShell";
import { RandomCardPageContent } from "@/app/components/reward/RandomCardPageContent";
import { useT } from "@/lib/i18n/I18nProvider";

/** แลกการ์ดสุ่ม — /reward/random-card */
export default function RandomCardPage() {
  const t = useT("rewards");
  return (
    <RewardPageShell title={t("randomCard.pageTitle")} parent>
      <RandomCardPageContent />
    </RewardPageShell>
  );
}
