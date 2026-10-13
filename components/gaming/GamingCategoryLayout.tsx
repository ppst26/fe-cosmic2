"use client";

import React from "react";
import { HeaderBar, Footer, CategoryNav } from "@/components/layout";
import { HeroSection } from "@/components/HeroBanner";
import { MarqueeTicker } from "@/components/MarqueeTicker";
import { LobbyCategorySidebar } from "@/components/LobbyCategorySidebar";
import { useAuthUI } from "@/context/AuthUIContext";
import { useDeposit } from "@/context/DepositContext";
import type { LobbyContent } from "@/lib/api/lobby";
import { getGamingCategory, type GamingCategoryId } from "@/lib/gamingCategories";
import "@/app/styles/gaming-lobby.css";

function navCatFromCategory(categoryId: GamingCategoryId): string {
  switch (categoryId) {
    case "slot":
      return "slot";
    case "casino":
      return "casino";
    case "sport":
      return "sport";
    case "fish":
      return "fish";
    case "card":
      return "table";
    default:
      return "home";
  }
}

export function GamingCategoryLayout({
  categoryId,
  content,
  children,
}: {
  categoryId: GamingCategoryId;
  /** เนื้อหา lobby ที่ layout (server) โหลดผ่าน loadLobbyContent() — มือถือใช้แสดง hero banner + marquee */
  content: LobbyContent;
  children: React.ReactNode;
}) {
  const meta = getGamingCategory(categoryId);
  const { openLogin, openRegister } = useAuthUI();
  const { openDeposit, openWithdraw } = useDeposit();
  const activeCat = navCatFromCategory(categoryId);

  if (!meta) return null;

  const { banners } = content;
  const heroItems = banners.peek.length > 0 ? banners.peek : banners.promoCarousel;

  return (
    <div className="flex min-h-screen flex-col page text-white selection:bg-purple-600 selection:text-[#0d141d]">
      <HeaderBar
        activeCat={activeCat}
        onSelectCat={() => {}}
        onOpenLogin={openLogin}
        onOpenRegister={openRegister}
        onOpenDeposit={openDeposit}
        onOpenWithdraw={openWithdraw}
      />

      <CategoryNav />

      {/* พื้นที่ด้านบนเว้นไว้สำหรับภาพ bg ของหมวด — ใส่รูปด้วย --category-hero-bg ใน gaming-lobby.css */}
      {/* มือถือ: layout เหมือนหน้าแรก — hero banner + marquee (ไม่มีพื้นที่ว่างสำหรับ bg) */}
      <div className="md:hidden">
        <HeroSection items={heroItems} />
        <MarqueeTicker messages={content.announcements} />
      </div>

      <div className="gaming-category-hero hidden md:block" data-category={categoryId} aria-hidden="true" />

      <div className="w-full max-w-[var(--lobby-content-max)] mx-auto flex-1 px-2 sm:px-4 lg:px-6 py-3 sm:py-4">
        <div className="flex items-start gap-1.5 sm:gap-2 md:block">
          {/* ต้องเป็น flex item ตรง ๆ (ไม่ห่อ div) เพื่อให้ sticky ทำงานตลอดความสูงของลิสต์ */}
          <LobbyCategorySidebar className="md:hidden" />
          <div className="min-w-0 flex-1">{children}</div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
