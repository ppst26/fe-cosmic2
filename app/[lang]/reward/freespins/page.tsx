"use client";

import React from "react";
import { RewardPageShell } from "@/app/components/reward/RewardPageShell";
import { FreespinsPageContent } from "@/app/components/reward/FreespinsPageContent";
import { useT } from "@/lib/i18n/I18nProvider";

/** แลกฟรีสปิน / ชิป — /reward/freespins */
export default function FreespinsPage() {
  const t = useT("rewards");
  return (
    <RewardPageShell title={t("freespins.title")} parent>
      <FreespinsPageContent />
    </RewardPageShell>
  );
}
