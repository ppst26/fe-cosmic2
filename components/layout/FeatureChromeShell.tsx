"use client";

import React from "react";
import { usePathname } from "@/lib/i18n/navigation";
import { useAuthUI } from "@/context/AuthUIContext";
import { useDeposit } from "@/context/DepositContext";
import { ThemeCustomizerModal } from "@/components/ThemeCustomizerModal";
import { HeaderWithGameNav } from "./HeaderWithGameNav";
import { Footer } from "./Footer";
import { FloatingControls } from "./FloatingControls";
import { FeatureChromeProvider } from "./FeatureChromeContext";

/** หน้าฟีเจอร์แบบ standalone ที่ใช้ header + footer ชุดเดียวกัน (ไม่รวม lobby / lottery / play ซึ่งมี shell ของตัวเอง) */
const FEATURE_PREFIXES = [
  "/cashback",
  "/event",
  "/promotions",
  "/search",
  "/transactions",
  "/vip",
  "/gems-store",
  "/missions",
  "/profile",
  "/referral",
  "/reward",
  "/wheel",
] as const;

function isFeaturePath(pathname: string): boolean {
  return FEATURE_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

/**
 * Shell ร่วมของหน้าฟีเจอร์ (vip · cashback · promotions · reward · wheel ฯลฯ)
 * วาด HeaderBar · CategoryNav · Footer · ปุ่มลอย ครั้งเดียวและคงอยู่ข้ามหน้า — สลับระหว่างหน้าเหล่านี้แล้ว chrome ไม่ remount จึงไม่กระพริบ
 * หน้าเดิมยังเรียก HeaderWithGameNav / Footer / FloatingControls ของตัวเองได้ตามเดิม แต่จะ render เป็น null เมื่ออยู่ใน shell นี้
 */
export function FeatureChromeShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { openLogin, openRegister } = useAuthUI();
  const { openDeposit, openWithdraw } = useDeposit();
  const [isThemeModalOpen, setIsThemeModalOpen] = React.useState(false);

  if (!isFeaturePath(pathname)) return <>{children}</>;

  return (
    <div className="feature-chrome-shell flex min-h-screen flex-col page text-white selection:bg-purple-600 selection:text-[#0d141d]">
      <HeaderWithGameNav
        activeCat={pathname.startsWith("/vip") ? "vip" : "home"}
        onSelectCat={() => {}}
        onOpenLogin={openLogin}
        onOpenRegister={openRegister}
        onOpenTheme={() => setIsThemeModalOpen(true)}
        onOpenDeposit={openDeposit}
        onOpenWithdraw={openWithdraw}
      />
      <div className="feature-chrome-body flex min-w-0 flex-1 flex-col">
        <FeatureChromeProvider value={true}>{children}</FeatureChromeProvider>
      </div>
      <Footer />
      <FloatingControls onOpenTheme={() => setIsThemeModalOpen(true)} onOpenChat={() => {}} />
      <ThemeCustomizerModal isOpen={isThemeModalOpen} onClose={() => setIsThemeModalOpen(false)} />
    </div>
  );
}
