"use client";

import React from "react";
import Link from "@/lib/i18n/navigation";
import { ArrowLeft } from "lucide-react";
import { HeaderBar, Footer, FloatingControls } from "@/components/layout";
import { Breadcrumb } from "@/components/Breadcrumb";
import { useAuthUI } from "@/context/AuthUIContext";
import { useDeposit } from "@/context/DepositContext";
export interface LoggedInStandaloneShellProps {
  title: string;
  breadcrumbLabel: string;
  backHref?: string;
  activeCat?: string;
  children: React.ReactNode;
}

/**
 * เลย์เอาต์หน้าย่อยที่ต้องล็อกอิน — คืนยอด / ประวัติธุรกรรม ฯลฯ
 */
export function LoggedInStandaloneShell({
  title,
  breadcrumbLabel,
  backHref = "/",
  activeCat = "home",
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
          <Link
            href={backHref}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-[#1b1b1b] px-2.5 py-1 text-xs font-bold text-zinc-300 transition-all hover:bg-[#252525] hover:text-white"
            aria-label="กลับ"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">กลับ</span>
          </Link>
          <Breadcrumb items={[{ label: "หน้าแรก", href: "/" }, { label: breadcrumbLabel }]} />
        </div>
      </div>

      <main className="mx-auto w-full max-w-[1240px] flex-1 px-3 py-4 sm:px-4 lg:px-6">
        <h1 className="mb-4 text-xl font-bold text-white sm:text-2xl">{title}</h1>
        {children}
      </main>

      <Footer />

      <FloatingControls onOpenTheme={() => {}} onOpenChat={() => {}} />

    </div>
  );
}
