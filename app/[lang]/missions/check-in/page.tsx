"use client";

import { useFeatureChromeMode } from "@/components/layout/FeatureChromeContext";
import React from "react";
import { PageSubHeader } from "@/components/layout/PageSubHeader";
import { HeaderWithGameNav } from "@/components/layout/HeaderWithGameNav";
import { Footer } from "@/components/layout/Footer";
import { FeaturePageTitle } from "@/components/layout/FeaturePageTitle";
import { DailyCheckInPageContent } from "@/app/components/missions/DailyCheckInPageContent";
import { useT } from "@/lib/i18n/I18nProvider";

export default function CheckInPage() {
  const t = useT("rewards");

  const mode = useFeatureChromeMode();
  if (mode === "hub") return <DailyCheckInPageContent embedded />;

  return (
    <div className="flex min-h-screen flex-col bg-[var(--surface-0)] text-white selection:bg-[var(--Main-Primary)] selection:text-[var(--cta-gold-fg)]">
      <HeaderWithGameNav />

      <main className="feature-page-container flex-1 px-4 py-1.5 sm:px-5 sm:py-5 lg:px-6">
        <PageSubHeader title={t("checkIn.title")} backHref="/" className="-mx-4 -mt-1.5 mb-4 sm:-mx-5 sm:-mt-5 md:hidden" />
        <FeaturePageTitle className="hidden md:block">{t("checkIn.title")}</FeaturePageTitle>
        <DailyCheckInPageContent />
      </main>

      <Footer />
    </div>
  );
}
