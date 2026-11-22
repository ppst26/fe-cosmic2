"use client";

import React from "react";
import { HeroSection } from "@/components/HeroBanner";
import { MarqueeTicker } from "@/components/MarqueeTicker";
import { LobbyCategorySidebar } from "@/components/LobbyCategorySidebar";
import { PageTransition } from "@/components/motion/PageTransition";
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

export function navCatFromCategory(categoryId: GamingCategoryId): string {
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

export function GamingCategoryBody({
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
  if (!meta) return null;

  const { banners } = content;
  const heroItems = banners.peek.length > 0 ? banners.peek : banners.promoCarousel;

  return (
    <div className="category-bg-page" data-category={categoryId}>
      {/* มือถือ: layout เหมือนหน้าแรก — hero banner + marquee (ไม่มีพื้นที่ว่างสำหรับ bg) */}
      <div className="md:hidden">
        <HeroSection items={heroItems} welcomeItems={banners.welcomeSlides} />
        <MarqueeTicker messages={content.announcements} />
      </div>

      <div className="gaming-category-hero hidden md:flex" data-category={categoryId}>
        <h1 key={categoryId} className="gaming-category-hero__title m-fade-up">
          <span className="gaming-category-hero__th lobby-hero-title">{CATEGORY_TITLES[categoryId].th}</span>
          <span className="gaming-category-hero__en">{CATEGORY_TITLES[categoryId].en}</span>
        </h1>
      </div>

      <div className="w-full max-w-[var(--lobby-content-max)] mx-auto flex-1 px-3 pb-4 pt-3 sm:px-4 sm:pt-4 lg:px-6">
        {/* padding/gap เท่ากับ GameLobbySection (หน้าแรก) — sidebar หมวดไม่ขยับตอนสลับหน้า */}
        <div className="flex items-start gap-2.5 sm:gap-3 md:block">
          {/* ต้องเป็น flex item ตรง ๆ (ไม่ห่อ div) เพื่อให้ sticky ทำงานตลอดความสูงของลิสต์ */}
          <LobbyCategorySidebar className="md:hidden" />
          <div className="min-w-0 flex-1">
            <PageTransition>{children}</PageTransition>
          </div>
        </div>
      </div>
    </div>
  );
}
