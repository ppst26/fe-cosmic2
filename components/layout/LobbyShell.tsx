"use client";

import React from "react";
import { HeaderBar, Footer, CategoryNav, FloatingControls } from "@/components/layout";
import { ThemeCustomizerModal } from "@/components/ThemeCustomizerModal";
import { GamingCategoryBody, navCatFromCategory } from "@/components/gaming/GamingCategoryLayout";
import { HomePageBody } from "@/app/[lang]/(lobby)/HomePageClient";
import { usePathname, useRouter } from "@/lib/i18n/navigation";
import { useAuthUI } from "@/context/AuthUIContext";
import { useDeposit } from "@/context/DepositContext";
import { GAMING_CATEGORIES, type GamingCategoryId } from "@/lib/gamingCategories";
import type { LobbyContent } from "@/lib/api/lobby";

/** หา category จาก pathname (ไม่รวม locale) — "/" = home · ไม่ตรงหมวดเกม = null */
function resolveShellRoute(pathname: string): { kind: "home" } | { kind: "category"; id: GamingCategoryId } | { kind: "other" } {
  if (pathname === "/") return { kind: "home" };
  for (const meta of Object.values(GAMING_CATEGORIES)) {
    if (pathname === meta.basePath || pathname.startsWith(`${meta.basePath}/`)) {
      return { kind: "category", id: meta.id };
    }
  }
  return { kind: "other" };
}

/**
 * Shell ร่วมของกลุ่ม (lobby) — หน้าแรก + สล็อต/คาสิโน/กีฬา/ยิงปลา/เกมไพ่
 * อินสแตนซ์เดียวคงอยู่ข้ามการสลับหมวด: HeaderBar · CategoryNav · Footer · ปุ่มลอย ไม่ remount
 * (เหมือน glass app/[lang]/(lobby)/layout.tsx) จึงไม่กระพริบ/ขยับตอนกดเมนู
 * เนื้อหากลางหน้าสลับตาม pathname · หน้าที่มี shell ของตัวเอง (เช่น /lottery) ส่งผ่าน children ตรง ๆ
 */
export function LobbyShell({ content, children }: { content: LobbyContent; children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { openLogin, openRegister } = useAuthUI();
  const { openDeposit, openWithdraw } = useDeposit();
  const [isThemeModalOpen, setIsThemeModalOpen] = React.useState(false);

  const route = resolveShellRoute(pathname);
  if (route.kind === "other") return <>{children}</>;

  const isHome = route.kind === "home";
  const activeCat = isHome ? "home" : navCatFromCategory(route.id);

  return (
    <div className="flex min-h-screen flex-col page text-white selection:bg-purple-600 selection:text-[#0d141d]">
      <HeaderBar
        activeCat={activeCat}
        onSelectCat={() => {}}
        onOpenLogin={openLogin}
        onOpenRegister={openRegister}
        onOpenTheme={isHome ? () => setIsThemeModalOpen(true) : undefined}
        onOpenDeposit={openDeposit}
        onOpenWithdraw={openWithdraw}
      />

      <CategoryNav />

      {isHome ? (
        <HomePageBody content={content} />
      ) : (
        <GamingCategoryBody categoryId={route.id} content={content}>
          {children}
        </GamingCategoryBody>
      )}

      <Footer />

      {/* ปุ่มลอย: เปลี่ยนสีธีม + live chat (mock → /support) */}
      <FloatingControls onOpenTheme={() => setIsThemeModalOpen(true)} onOpenChat={() => router.push("/support")} />
      <ThemeCustomizerModal isOpen={isThemeModalOpen} onClose={() => setIsThemeModalOpen(false)} />
    </div>
  );
}
