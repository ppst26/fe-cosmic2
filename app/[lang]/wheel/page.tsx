"use client";

import React from "react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { HeaderWithGameNav, Footer, FeaturePageTitle } from "@/components/layout";
import { LuckyWheelPageContent } from "@/app/components/wheel/LuckyWheelPageContent";
import { useAuthUI } from "@/context/AuthUIContext";
import { useDeposit } from "@/context/DepositContext";
import { useT } from "@/lib/i18n/I18nProvider";

export default function LuckyWheelPage() {
  const t = useT("rewards");
  const { openLogin, openRegister } = useAuthUI();
  const { openDeposit, openWithdraw } = useDeposit();

  return (
    <div className="min-h-screen page text-white flex flex-col selection:bg-purple-500 selection:text-[#0d141d]">
      <HeaderWithGameNav
        onOpenLogin={openLogin}
        onOpenRegister={openRegister}
        onOpenDeposit={openDeposit}
        onOpenWithdraw={openWithdraw}
      />

      <main className="feature-page-container flex-1 px-3.5 py-1.5 sm:px-5 sm:py-5">
        <Breadcrumb
          className="mb-1 hidden md:block"
          items={[
            { label: "หน้าแรก", href: "/" },
            { label: t("wheel.title") },
          ]}
        />
        <FeaturePageTitle className="hidden md:block">{t("wheel.title")}</FeaturePageTitle>
        <LuckyWheelPageContent />
      </main>

      <Footer />
    </div>
  );
}
