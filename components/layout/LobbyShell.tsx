"use client";

import { useIsDesktop } from "@/app/components/hub/useIsDesktop";
import dynamic from "next/dynamic";
import { useCosmicDesign } from "@/lib/theme";
import React from "react";
import { HeaderBar, Footer, CategoryNav, FloatingControls } from "@/components/layout";
import { GamingCategoryBody, navCatFromCategory } from "@/components/gaming/GamingCategoryLayout";
import { HomePageBody } from "@/app/[lang]/(lobby)/HomePageClient";
import { usePathname, useRouter } from "@/lib/i18n/navigation";
import { useAuthUI } from "@/context/AuthUIContext";
import { useDeposit } from "@/context/DepositContext";
import { lobbyCategoryForPath } from "@/lib/gamingCategories";
import type { LobbyContent } from "@/lib/api/lobby";

const LotteryHubContent = dynamic(() => import("@/app/components/lottery/LotteryHubContent").then(m => m.LotteryHubContent));


/**
 * Shell ร่วมของกลุ่ม (lobby) — หน้าแรก + สล็อต/คาสิโน/กีฬา/ยิงปลา/เกมไพ่
 * อินสแตนซ์เดียวคงอยู่ข้ามการสลับหมวด: HeaderBar · CategoryNav · Footer · ปุ่มลอย ไม่ remount
 * (เหมือน glass app/[lang]/(lobby)/layout.tsx) จึงไม่กระพริบ/ขยับตอนกดเมนู
 * เนื้อหากลางหน้าสลับตาม pathname · หน้าที่มี shell ของตัวเอง (เช่น /lottery) ส่งผ่าน children ตรง ๆ
 */
export function LobbyShell({ content, children, backdrop = false }: { content: LobbyContent; children: React.ReactNode; backdrop?: boolean }) {
  const pathname = usePathname();
  const router = useRouter();
  const { openLogin, openRegister } = useAuthUI();
  const { openDeposit, openWithdraw } = useDeposit();

  const cosmic = useCosmicDesign();
  const category = lobbyCategoryForPath(pathname);
  const desktop = useIsDesktop();
  const lottery = cosmic && desktop && pathname === "/lottery";
  const wheel = pathname === "/wheel";
  if (!backdrop && !category && !lottery && !wheel && pathname !== "/") return <>{children}</>;
  const wallpaper = content.banners.backgroundUrl;
  const background = wallpaper && /^(?:https:\/\/|\/(?!\/))/.test(wallpaper)
    ? { "--lobby-wallpaper": "url(" + JSON.stringify(wallpaper) + ")" } as React.CSSProperties
    : undefined;
  const activeCat = category ? navCatFromCategory(category.id) : "home";

  return (
    <div style={background} data-lobby-frame={cosmic && (!wheel || desktop) ? "" : undefined} className="flex min-h-screen flex-col page text-white selection:bg-purple-600 selection:text-[#0d141d]">
      <HeaderBar
        activeCat={activeCat}
        onSelectCat={() => {}}
        onOpenLogin={openLogin}
        onOpenRegister={openRegister}
        onOpenDeposit={openDeposit}
        onOpenWithdraw={openWithdraw}
      />

      {!cosmic && <CategoryNav />}

      {wheel && (!desktop || !cosmic) ? (
        <main className="feature-page-container flex-1 px-3.5 py-1.5 sm:px-5 sm:py-5">{children}</main>
      ) : cosmic || !category ? (
        <HomePageBody content={content}>
          {lottery ? <LotteryHubContent /> : category || wheel ? children : null}
        </HomePageBody>
      ) : (
        <GamingCategoryBody categoryId={category.id} content={content}>
          {children}
        </GamingCategoryBody>
      )}

      <Footer />

      {/* ปุ่มลอย: live chat (mock → /support) */}
      <FloatingControls onOpenChat={() => router.push("/support")} />
    </div>
  );
}
