"use client";

import { useFeatureChromeMode } from "@/components/layout/FeatureChromeContext";
import React from "react";
import { HeaderWithGameNav, Footer, FloatingControls } from "@/components/layout";
import { useAuth } from "@/app/components/auth/AuthProvider";
import { useAuthUI } from "@/context/AuthUIContext";
import { useDeposit } from "@/context/DepositContext";
import { ProfileAccountPageContent } from "@/app/components/profile/ProfileAccountPageContent";

/**
 * หน้าข้อมูลบัญชี (/profile/account) — เนื้อหาอยู่ใน ProfileAccountPageContent
 */
export default function ProfileAccountPage() {
  const { isLoading } = useAuth();
  const { openLogin, openRegister } = useAuthUI();
  const { openDeposit, openWithdraw } = useDeposit();

  const mode = useFeatureChromeMode();
  if (isLoading) return null;
  if (mode === "hub") return <ProfileAccountPageContent />;

  return (
    <div className="min-h-screen flex flex-col page text-white">
      <HeaderWithGameNav
        onOpenLogin={openLogin}
        onOpenRegister={openRegister}
        onOpenDeposit={openDeposit}
        onOpenWithdraw={openWithdraw}
      />

      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-5 lg:px-6 py-3 sm:py-5">
        <ProfileAccountPageContent />
      </main>

      <FloatingControls onOpenChat={() => {}} />

      <Footer />
    </div>
  );
}
