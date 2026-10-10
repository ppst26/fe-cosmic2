"use client";

import React, { useState } from "react";
import Link from "@/lib/i18n/navigation";
import {
  HeaderBar,
  CategoryNav,
  JackpotSidebar,
  FloatingControls,
  Footer,
} from "@/components/layout";
import { HeroSection } from "@/components/HeroBanner";
import { GameLobbySection } from "@/components/GameLobbySection";
import { MarqueeTicker } from "@/components/MarqueeTicker";
import { QuickActionCards } from "@/components/QuickActionCards";
import { MostOnlineSection } from "@/components/MostOnlineSection";
import { GameCard } from "@/components/GameCard";
import { ProviderCard } from "@/components/ProviderCard";
import { ThemeCustomizerModal } from "@/components/ThemeCustomizerModal";
import { HallOfFame } from "@/components/HallOfFame";
import { PromoCarousel } from "@/components/PromoCarousel";
import { PopularHighlights } from "@/components/PopularHighlights";
import { GameSearchBar } from "@/components/GameSearchBar";
import { TournamentsSection } from "@/components/TournamentsSection";
import { ProvidersSection } from "@/components/ProvidersSection";
import { useAuthUI } from "@/context/AuthUIContext";
import { useDeposit } from "@/context/DepositContext";
import { POPULAR_GAMES, PROVIDERS, HERO_SLIDES } from "@/data";
import { slotsProviderHref } from "@/lib/gamingRoutes";
import { PROMOTIONS } from "@/data/promotions";
import { LOBBY_TOURNAMENTS_SECTION } from "@/data/lobbyTournaments";

export default function HomePage() {
  const [activeCat, setActiveCat] = useState("home");
  const [gameSubTab, setGameSubTab] = useState<"hot" | "recent" | "fav">("hot");
  const { openLogin, openRegister } = useAuthUI();
  const { openDeposit, openWithdraw } = useDeposit();
  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);
  const [activeTheme, setActiveTheme] = useState("black-purple");
  const promoItems =
    PROMOTIONS.length > 0
      ? PROMOTIONS.slice(0, 5).map((p) => ({
          id: p.id,
          title: p.title,
          subtitle: p.desc,
          href: "/promotions",
          bannerSrc: p.bannerUrl,
          bannerAlt: p.title,
        }))
      : HERO_SLIDES.map((b, i) => ({
          id: `hero-${i}`,
          title: b.alt,
          href: "/promotions",
          bannerSrc: b.src,
          bannerAlt: b.alt,
        }));

  const highlightItems = POPULAR_GAMES.slice(0, 4).map((g) => ({
    id: g.id,
    title: g.name,
    href: "/slots",
    imageSrc: g.image,
    type: "image" as const,
  }));

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-white">
      {/* 1. Header Bar */}
      <HeaderBar
        onOpenLogin={openLogin}
        onOpenRegister={openRegister}
        onOpenTheme={() => setIsThemeModalOpen(true)}
        onOpenDeposit={openDeposit}
        onOpenWithdraw={openWithdraw}
        activeCat={activeCat}
        onSelectCat={setActiveCat}
      />

      <CategoryNav activeCat={activeCat} onSelectCat={setActiveCat} />

      {/* 2. Hero Carousel Banner */}
      <HeroSection />

      {/* 3. Marquee Announcement */}
      <MarqueeTicker />

      

      {/* 4. Game Lobby Section with Sidebar (Mobile First - includes Most Online Section) */}
      <GameLobbySection />

      {/* 5. Main Content Layout Grid (Desktop Only) */}
      <main className="hidden md:block flex-1 w-full max-w-[1440px] mx-auto px-4 lg:px-6 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
          {/* Main Feed Column (75%) */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-6">
            {/* Most Online Section (ออนไลน์มากที่สุดในขณะนี้ 6 Items) */}
            <MostOnlineSection />

            {/* Quick Action Promo & Referral Cards */}
            <QuickActionCards />

            {/* Category Sub-tabs (เกมฮิต, เล่นล่าสุด, เกมโปรด - แสดงเฉพาะหน้าหลัก) */}
            {activeCat === "home" && (
              <div className="flex items-center gap-2 pb-2">
                <button
                  onClick={() => setGameSubTab("hot")}
                  className={`flex items-center gap-1.5 font-semibold transition-all cursor-pointer ${
                    gameSubTab === "hot"
                      ? "gold-tab gold-tab--compact"
                      : "px-4 py-2 rounded-full border-0 text-xs sm:text-sm bg-[var(--surface-2)] lobby-tab-inactive hover:bg-[var(--surface-3)]"
                  }`}
                >
                  <span>🔥</span>
                  <span>เกมฮิต</span>
                </button>

                <button
                  onClick={() => setGameSubTab("recent")}
                  className={`flex items-center gap-1.5 font-semibold transition-all cursor-pointer ${
                    gameSubTab === "recent"
                      ? "gold-tab gold-tab--compact"
                      : "px-4 py-2 rounded-full border-0 text-xs sm:text-sm bg-[var(--surface-2)] lobby-tab-inactive hover:bg-[var(--surface-3)]"
                  }`}
                >
                  <span>⏱️</span>
                  <span>เล่นล่าสุด</span>
                </button>

                <button
                  onClick={() => setGameSubTab("fav")}
                  className={`flex items-center gap-1.5 font-semibold transition-all cursor-pointer ${
                    gameSubTab === "fav"
                      ? "gold-tab gold-tab--compact"
                      : "px-4 py-2 rounded-full border-0 text-xs sm:text-sm bg-[var(--surface-2)] lobby-tab-inactive hover:bg-[var(--surface-3)]"
                  }`}
                >
                  <span>⭐</span>
                  <span>เกมโปรด</span>
                </button>
              </div>
            )}

            {/* Section 1: 50 เกมฮิตช่วงนี้ (Popular Games - Thrill Borderless Card Well) */}
            <section>
              <div className="mb-4 flex items-center justify-between rounded-xl border-0 bg-[#161616] px-4 py-2.5 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)]">
                <div className="flex items-center gap-2">
                  <span className="text-xl">🔥</span>
                  <h2 className="text-base sm:text-lg font-semibold text-white tracking-wide">
                    50 เกมฮิตช่วงนี้
                  </h2>
                </div>
                <Link
                  href="/slots"
                  className="text-xs sm:text-sm font-semibold text-purple-300 hover:text-white underline cursor-pointer"
                >
                  ดูทั้งหมด
                </Link>
              </div>

              {/* Games Grid (2 cols on mobile, 3 cols sm, 4 cols md, 5 cols xl) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3.5">
                {POPULAR_GAMES.map((game, index) => (
                  <GameCard
                    key={game.id}
                    game={game}
                    featured={index === 0}
                  />
                ))}
              </div>
            </section>

            {/* Section 2: ค่ายเกมของเรา (Game Providers - Thrill Borderless Grid) */}
            <section className="pt-2">
              <div className="mb-4 flex items-center justify-between rounded-xl border-0 bg-[#161616] px-4 py-2.5 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)]">
                <div className="flex items-center gap-2">
                  <span className="text-xl">🎰</span>
                  <h2 className="text-base sm:text-lg font-semibold text-white tracking-wide">
                    ค่ายเกมของเรา
                  </h2>
                </div>
                <Link
                  href="/slots"
                  className="text-xs sm:text-sm font-semibold text-purple-300 hover:text-white underline cursor-pointer"
                >
                  ดูทั้งหมด
                </Link>
              </div>

              {/* Providers Grid (6 columns of rounded-20px Dual-Gradient Cards) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {PROVIDERS.map((provider) => (
                  <Link
                    key={provider.id}
                    href={slotsProviderHref(provider.id)}
                    className="block min-w-0"
                    onClick={() => setActiveCat("slot")}
                  >
                    <ProviderCard provider={provider} />
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* Right Sidebar Widgets Column (25%) */}
          <div className="lg:col-span-4 xl:col-span-3">
            <div className="sticky top-20 space-y-4">
              <JackpotSidebar />
            </div>
          </div>
        </div>
      </main>

      {/* Hall of Fame Section (ต่อด้านล่าง ก่อน Footer) */}
      <section className="w-full max-w-[1440px] mx-auto px-2 sm:px-4 lg:px-6 py-4 space-y-2">
        <HallOfFame />
        <TournamentsSection items={LOBBY_TOURNAMENTS_SECTION} />
        <ProvidersSection />
      </section>

      {/* 6. Footer */}
      <Footer />

      {/* 7. Floating Controls (Theme FAB & Live Chat) */}
      <FloatingControls
        onOpenTheme={() => setIsThemeModalOpen(true)}
        onOpenChat={() => alert("เชื่อมต่อฝ่ายบริการลูกค้า 24 ชั่วโมง")}
      />

      <ThemeCustomizerModal
        isOpen={isThemeModalOpen}
        onClose={() => setIsThemeModalOpen(false)}
        activeTheme={activeTheme}
        onSelectTheme={(themeKey) => {
          setActiveTheme(themeKey);
          setIsThemeModalOpen(false);
        }}
      />

    </div>
  );
}
