"use client";

import React, { useState } from "react";
import { HeaderWithGameNav, Footer, FloatingControls, FeaturePageTitle } from "@/components/layout";
import type { BreadcrumbItem } from "@/components/Breadcrumb";
import { PageSubHeader } from "@/components/layout/PageSubHeader";
import { ThemeCustomizerModal } from "@/components/ThemeCustomizerModal";
import { useAuthUI } from "@/context/AuthUIContext";
import { useDeposit } from "@/context/DepositContext";
export interface LoggedInStandaloneShellProps {
  title: string;
  breadcrumbLabel: string;
  breadcrumbItems?: BreadcrumbItem[];
  backHref?: string;
  activeCat?: string;
  /** ซ่อน h1 ในหน้า — ใช้หัวข้อในเนื้อหาแทน */
  hidePageTitle?: boolean;
  /** deprecated — แถบหัวหน้าย่อยแบบ glass แสดงปุ่มย้อนกลับเสมอ */
  showBackButton?: boolean;
  children: React.ReactNode;
}

/**
 * เลย์เอาต์หน้าย่อยที่ต้องล็อกอิน — คืนยอด / ประวัติธุรกรรม ฯลฯ
 */
export function LoggedInStandaloneShell({
  title,
  backHref = "/",
  activeCat = "home",
  hidePageTitle = false,
  children,
}: LoggedInStandaloneShellProps) {
  const { openLogin, openRegister } = useAuthUI();
  const { openDeposit, openWithdraw } = useDeposit();
  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);
  return (
    <div className="min-h-screen flex flex-col page text-white selection:bg-purple-600 selection:text-[#0d141d]">
      <HeaderWithGameNav
        activeCat={activeCat}
        onSelectCat={() => {}}
        onOpenLogin={openLogin}
        onOpenRegister={openRegister}
        onOpenTheme={() => setIsThemeModalOpen(true)}
        onOpenDeposit={openDeposit}
        onOpenWithdraw={openWithdraw}
      />

      {/* มือถือ: แถบหัวหน้าย่อยแบบ glass (ปุ่มย้อนกลับวงกลม + ชื่อหน้ากึ่งกลาง) */}
      <PageSubHeader title={title} backHref={backHref} className="md:hidden" />

      <main className="feature-page-container flex-1 px-3 py-2 sm:px-4 sm:py-4 lg:px-6">
        {hidePageTitle ? null : <FeaturePageTitle className="hidden md:block">{title}</FeaturePageTitle>}
        {children}
      </main>

      <Footer />

      <ThemeCustomizerModal
        isOpen={isThemeModalOpen}
        onClose={() => setIsThemeModalOpen(false)}
      />
      <FloatingControls onOpenTheme={() => setIsThemeModalOpen(true)} onOpenChat={() => {}} />

    </div>
  );
}
