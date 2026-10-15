"use client";

import React from "react";
import { HeaderBar, Footer, CategoryNav, FloatingControls } from "@/components/layout";
import { ThemeCustomizerModal } from "@/components/ThemeCustomizerModal";
import { useRouter } from "@/lib/i18n/navigation";
import { HeroSection } from "@/components/HeroBanner";
import { MarqueeTicker } from "@/components/MarqueeTicker";
import { LobbyCategorySidebar } from "@/components/LobbyCategorySidebar";
import { useAuthUI } from "@/context/AuthUIContext";
import { useDeposit } from "@/context/DepositContext";
import type { LobbyContent } from "@/lib/api/lobby";
import { getGamingCategory, type GamingCategoryId } from "@/lib/gamingCategories";
import "@/app/styles/gaming-lobby.css";

/** ชื่อหน้าบนพื้นที่ hero (desktop) — ไทยใหญ่ · อังกฤษเล็ก */
const CATEGORY_TITLES: Record<GamingCategoryId, { th: string; en: string }> = {
  slot: { th: "สล็อต", en: "Slots" },
  casino: { th: "คาสิโน", en: "Live Casino" },
  sport: { th: "กีฬา", en: "Sports" },
  fish: { th: "ยิงปลา", en: "Fishing" },
  card: { th: "เกมไพ่", en: "Card Games" },
};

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
  const router = useRouter();
  const [isThemeModalOpen, setIsThemeModalOpen] = React.useState(false);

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

      <div className="gaming-category-hero hidden md:flex" data-category={categoryId}>
        <h1 className="gaming-category-hero__title">
          <span className="gaming-category-hero__th lobby-hero-title">{CATEGORY_TITLES[categoryId].th}</span>
          <span className="gaming-category-hero__en">{CATEGORY_TITLES[categoryId].en}</span>
        </h1>
      </div>

      <div className="w-full max-w-[var(--lobby-content-max)] mx-auto flex-1 px-2 sm:px-4 lg:px-6 py-2 sm:py-4">
        <div className="flex items-start gap-1.5 sm:gap-2 md:block">
          {/* ต้องเป็น flex item ตรง ๆ (ไม่ห่อ div) เพื่อให้ sticky ทำงานตลอดความสูงของลิสต์ */}
          <LobbyCategorySidebar className="md:hidden" />
          <div className="min-w-0 flex-1">{children}</div>
        </div>
      </div>

      <Footer />

      {/* ปุ่มลอย: เปลี่ยนสีธีม + live chat (mock → /support) */}
      <FloatingControls onOpenTheme={() => setIsThemeModalOpen(true)} onOpenChat={() => router.push("/support")} />
      <ThemeCustomizerModal isOpen={isThemeModalOpen} onClose={() => setIsThemeModalOpen(false)} />
    </div>
  );
}
