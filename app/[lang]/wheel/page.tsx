"use client";

import React from "react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { HeaderBar, Footer } from "@/components/layout";
import { LuckyWheelPageContent } from "@/app/components/wheel/LuckyWheelPageContent";
import { useAuthUI } from "@/context/AuthUIContext";
import { useDeposit } from "@/context/DepositContext";
import { useT } from "@/lib/i18n/I18nProvider";

export default function LuckyWheelPage() {
  const t = useT("rewards");
  const { openLogin, openRegister } = useAuthUI();
  const { openDeposit, openWithdraw } = useDeposit();

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white flex flex-col selection:bg-purple-500 selection:text-[#26262a]">
      <HeaderBar
        onOpenLogin={openLogin}
        onOpenRegister={openRegister}
        onOpenDeposit={openDeposit}
        onOpenWithdraw={openWithdraw}
      />

      <main className="flex-1 w-full max-w-4xl mx-auto px-3.5 sm:px-5 py-3 sm:py-5">
        <Breadcrumb
          items={[
            { label: "หน้าแรก", href: "/" },
            { label: t("wheel.title") },
          ]}
          shareTitle="วงล้อพารวย - CMB Neptune"
        />
        <LuckyWheelPageContent />
      </main>

      <Footer />
    </div>
  );
}
