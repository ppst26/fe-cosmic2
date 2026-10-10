"use client";

import React from "react";
import { RewardPageShell } from "@/app/components/reward/RewardPageShell";
import { LuckyBoxPageContent } from "@/app/components/reward/LuckyBoxPageContent";
import { useT } from "@/lib/i18n/I18nProvider";

/** แลกกล่องสุ่ม — /reward/lucky-box */
export default function LuckyBoxPage() {
  const t = useT("rewards");
  return (
    <RewardPageShell title={t("luckyBox.pageTitle")} parent>
      <LuckyBoxPageContent />
    </RewardPageShell>
  );
}
