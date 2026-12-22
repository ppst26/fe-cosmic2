"use client";

import { useFeatureChromeMode } from "@/components/layout/FeatureChromeContext";
import React from "react";
import { PageSubHeader } from "@/components/layout/PageSubHeader";
import { HeaderWithGameNav, Footer, FloatingControls, FeaturePageTitle } from "@/components/layout";
import { useAuthUI } from "@/context/AuthUIContext";
import { useDeposit } from "@/context/DepositContext";
import { ReferralPageContent } from "@/app/components/referral/ReferralPageContent";
import { useT } from "@/lib/i18n/I18nProvider";

export default function ReferralPage() {
  const t = useT("referral");
  const { openLogin, openRegister } = useAuthUI();
  const { openDeposit, openWithdraw } = useDeposit();

  const mode = useFeatureChromeMode();
  if (mode === "hub") return <ReferralPageContent />;

  return (
    <div className="min-h-screen flex flex-col page text-white">
      <HeaderWithGameNav
        onOpenLogin={openLogin}
        onOpenRegister={openRegister}
        onOpenDeposit={openDeposit}
        onOpenWithdraw={openWithdraw}
      />

      <main className="feature-page-container flex-1 px-4 py-1.5 sm:px-5 sm:py-5 lg:px-6 space-y-4">
        <PageSubHeader title={t("pageTitle")} backHref="/" className="-mx-4 -mt-1.5 mb-4 sm:-mx-5 sm:-mt-5 md:hidden" />
        <FeaturePageTitle className="hidden md:block">{t("pageTitle")}</FeaturePageTitle>

        <ReferralPageContent />
      </main>

      <FloatingControls onOpenChat={() => {}} />

      <Footer />
    </div>
  );
}
