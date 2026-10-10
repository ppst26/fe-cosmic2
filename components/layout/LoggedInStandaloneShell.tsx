"use client";

import React from "react";
import Link from "@/lib/i18n/navigation";
import { ArrowLeft } from "lucide-react";
import { HeaderBar, Footer, FloatingControls } from "@/components/layout";
import { Breadcrumb, type BreadcrumbItem } from "@/components/Breadcrumb";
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
  showBackButton?: boolean;
  shareTitle?: string;
  children: React.ReactNode;
}

/**
 * เลย์เอาต์หน้าย่อยที่ต้องล็อกอิน — คืนยอด / ประวัติธุรกรรม ฯลฯ
 */
export function LoggedInStandaloneShell({
  title,
  breadcrumbLabel,
  breadcrumbItems,
  backHref = "/",
  activeCat = "home",
  hidePageTitle = false,
  showBackButton = true,
  shareTitle,
  children,
}: LoggedInStandaloneShellProps) {
  const { openLogin, openRegister } = useAuthUI();
  const { openDeposit, openWithdraw } = useDeposit();
  return (
    <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-white selection:bg-purple-600 selection:text-[#26262a]">
      <HeaderBar
        activeCat={activeCat}
        onSelectCat={() => {}}
        onOpenLogin={openLogin}
        onOpenRegister={openRegister}
        onOpenTheme={() => {}}
        onOpenDeposit={openDeposit}
        onOpenWithdraw={openWithdraw}
      />

      <div className="sticky top-[56px] z-30 w-full border-b border-white/[0.06] bg-[#141414]/70 backdrop-blur-md sm:top-[64px]">
        <div className="mx-auto flex max-w-[1240px] items-center gap-3 px-3 py-2 sm:px-4 lg:px-6">
          {showBackButton ? (
            <Link
              href={backHref}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-[#1b1b1b] px-2.5 py-1 text-xs font-semibold text-zinc-300 transition-all hover:bg-[#252525] hover:text-white"
              aria-label="กลับ"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">กลับ</span>
            </Link>
          ) : null}
          <Breadcrumb
            className="min-w-0 flex-1 py-0"
            items={breadcrumbItems ?? [{ label: "หน้าแรก", href: "/" }, { label: breadcrumbLabel }]}
            shareTitle={shareTitle ?? title}
          />
        </div>
      </div>

      <main className="mx-auto w-full max-w-[1240px] flex-1 px-3 py-3 sm:px-4 sm:py-4 lg:px-6">
        {hidePageTitle ? null : (
          <h1 className="mb-4 text-xl font-semibold text-white sm:text-2xl">{title}</h1>
        )}
        {children}
      </main>

      <Footer />

      <FloatingControls onOpenTheme={() => {}} onOpenChat={() => {}} />

    </div>
  );
}
