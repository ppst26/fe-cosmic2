"use client";

import React, { useState } from "react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { HeaderWithGameNav, Footer, FloatingControls, FeaturePageTitle } from "@/components/layout";
import { ThemeCustomizerModal } from "@/components/ThemeCustomizerModal";
import { useAuthUI } from "@/context/AuthUIContext";
import { useDeposit } from "@/context/DepositContext";
import { ReferralPageContent } from "@/app/components/referral/ReferralPageContent";
import { useT } from "@/lib/i18n/I18nProvider";

export default function ReferralPage() {
  const t = useT("referral");
  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);
  const { openLogin, openRegister } = useAuthUI();
  const { openDeposit, openWithdraw } = useDeposit();

  return (
    <div className="min-h-screen flex flex-col page text-white">
      <HeaderWithGameNav
        onOpenLogin={openLogin}
        onOpenRegister={openRegister}
        onOpenTheme={() => setIsThemeModalOpen(true)}
        onOpenDeposit={openDeposit}
        onOpenWithdraw={openWithdraw}
      />

      <main className="feature-page-container flex-1 px-3.5 py-1.5 sm:px-5 sm:py-5 lg:px-6 space-y-4">
        <Breadcrumb
          className="mb-1"
          items={[
            { label: "กิจกรรม", href: "/" },
            { label: "แชร์รับรายได้", href: "/referral" },
            { label: t("pageTitle") },
          ]}
        />
        <FeaturePageTitle>{t("pageTitle")}</FeaturePageTitle>

        <ReferralPageContent />
      </main>

      <ThemeCustomizerModal
        isOpen={isThemeModalOpen}
        onClose={() => setIsThemeModalOpen(false)}
      />

      <FloatingControls onOpenTheme={() => setIsThemeModalOpen(true)} onOpenChat={() => {}} />

      <Footer />
    </div>
  );
}
