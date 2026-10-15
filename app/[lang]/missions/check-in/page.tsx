"use client";

import React from "react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { HeaderWithGameNav } from "@/components/layout/HeaderWithGameNav";
import { Footer } from "@/components/layout/Footer";
import { FeaturePageTitle } from "@/components/layout/FeaturePageTitle";
import { DailyCheckInPageContent } from "@/app/components/missions/DailyCheckInPageContent";
import { useT } from "@/lib/i18n/I18nProvider";

export default function CheckInPage() {
  const t = useT("rewards");

  return (
    <div className="flex min-h-screen flex-col bg-[var(--surface-0)] text-white selection:bg-[var(--Main-Primary)] selection:text-[var(--cta-gold-fg)]">
      <HeaderWithGameNav />

      <main className="feature-page-container flex-1 px-3.5 py-1.5 sm:px-5 sm:py-5 lg:px-6">
        <Breadcrumb
          className="mb-1"
          items={[{ label: "หน้าแรก", href: "/" }, { label: t("checkIn.title") }]}
        />
        <FeaturePageTitle>{t("checkIn.title")}</FeaturePageTitle>
        <DailyCheckInPageContent />
      </main>

      <Footer />
    </div>
  );
}
