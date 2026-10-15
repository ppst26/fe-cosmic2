"use client";

import React from "react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { HeaderBar } from "@/components/layout/HeaderBar";
import { Footer } from "@/components/layout/Footer";
import { DailyCheckInPageContent } from "@/app/components/missions/DailyCheckInPageContent";
import { useT } from "@/lib/i18n/I18nProvider";

export default function CheckInPage() {
  const t = useT("rewards");

  return (
    <div className="flex min-h-screen flex-col bg-[var(--surface-0)] text-white selection:bg-[var(--Main-Primary)] selection:text-[var(--cta-gold-fg)]">
      <HeaderBar />

      <main className="mx-auto w-full max-w-[var(--lobby-content-max)] flex-1 px-3.5 py-1.5 sm:px-5 sm:py-5 lg:px-6">
        <Breadcrumb
          items={[{ label: "หน้าแรก", href: "/" }, { label: t("checkIn.title") }]}
        />
        <DailyCheckInPageContent />
      </main>

      <Footer />
    </div>
  );
}
