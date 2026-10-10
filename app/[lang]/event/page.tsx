"use client";

import React from "react";
import { LoggedInStandaloneShell } from "@/components/layout/LoggedInStandaloneShell";
import { ActivitiesHubPageContent } from "@/app/components/activities/ActivitiesHubPageContent";
import { useT } from "@/lib/i18n/I18nProvider";

/** หน้ากิจกรรม (/event) — แยกจากโปรโมชั่น */
export default function EventPage() {
  const t = useT("rewards");
  return (
    <LoggedInStandaloneShell
      title={t("activities.title")}
      breadcrumbLabel={t("activities.title")}
      activeCat="home"
    >
      <ActivitiesHubPageContent />
    </LoggedInStandaloneShell>
  );
}
