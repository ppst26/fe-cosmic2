"use client";

import React, { useState } from "react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { HeaderBar, Footer, FloatingControls } from "@/components/layout";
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
    <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-white">
      <HeaderBar
        onOpenLogin={openLogin}
        onOpenRegister={openRegister}
        onOpenTheme={() => setIsThemeModalOpen(true)}
        onOpenDeposit={openDeposit}
        onOpenWithdraw={openWithdraw}
      />

      <main className="flex-1 w-full max-w-[560px] mx-auto px-3.5 sm:px-5 py-3 sm:py-5 space-y-4">
        <Breadcrumb
          items={[
            { label: "กิจกรรม", href: "/" },
            { label: "แชร์รับรายได้", href: "/referral" },
            { label: t("pageTitle") },
          ]}
          shareTitle={t("promo.title")}
        />

        <ReferralPageContent />
      </main>

      <ThemeCustomizerModal
        isOpen={isThemeModalOpen}
        onClose={() => setIsThemeModalOpen(false)}
        activeTheme="black-purple"
        onSelectTheme={() => setIsThemeModalOpen(false)}
      />

      <FloatingControls onOpenTheme={() => setIsThemeModalOpen(true)} onOpenChat={() => {}} />

      <Footer />
    </div>
  );
}
