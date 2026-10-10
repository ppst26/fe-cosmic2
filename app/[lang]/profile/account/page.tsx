"use client";

import React, { useState } from "react";
import { HeaderBar, Footer, FloatingControls } from "@/components/layout";
import { ThemeCustomizerModal } from "@/components/ThemeCustomizerModal";
import { useAuth } from "@/app/components/auth/AuthProvider";
import { useAuthUI } from "@/context/AuthUIContext";
import { useDeposit } from "@/context/DepositContext";
import { ProfileAccountPageContent } from "@/app/components/profile/ProfileAccountPageContent";

/**
 * หน้าข้อมูลบัญชี (/profile/account) — เนื้อหาอยู่ใน ProfileAccountPageContent
 */
export default function ProfileAccountPage() {
  const { isLoading } = useAuth();
  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);
  const { openLogin, openRegister } = useAuthUI();
  const { openDeposit, openWithdraw } = useDeposit();

  if (isLoading) return null;

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-white">
      <HeaderBar
        onOpenLogin={openLogin}
        onOpenRegister={openRegister}
        onOpenTheme={() => setIsThemeModalOpen(true)}
        onOpenDeposit={openDeposit}
        onOpenWithdraw={openWithdraw}
      />

      <main className="flex-1 w-full max-w-[500px] mx-auto px-3.5 sm:px-5 py-3 sm:py-5">
        <ProfileAccountPageContent />
      </main>

      <ThemeCustomizerModal
        isOpen={isThemeModalOpen}
        onClose={() => setIsThemeModalOpen(false)}
        activeTheme="black-purple"
        onSelectTheme={() => setIsThemeModalOpen(false)}
      />

      <FloatingControls
        onOpenTheme={() => setIsThemeModalOpen(true)}
        onOpenChat={() => {}}
      />

      <Footer />
    </div>
  );
}
