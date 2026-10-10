"use client";

import React, { useState } from "react";
import Link from "@/lib/i18n/navigation";
import { useRouter } from "@/lib/i18n/navigation";
import {
  HeaderBar,
  CategoryNav,
  JackpotSidebar,
  FloatingControls,
  Footer,
} from "@/components/layout";
import { HeroSection } from "@/components/HeroBanner";
import { GameLobbySection } from "@/components/GameLobbySection";
import { HomeScreenShortcutPromo } from "@/app/components/home/HomeScreenShortcutPromo";
import { MarqueeTicker } from "@/components/MarqueeTicker";
import { QuickActionCards } from "@/components/QuickActionCards";
import { MostOnlineSection } from "@/components/MostOnlineSection";
import { GameCard } from "@/components/GameCard";
import { ProviderCard } from "@/components/ProviderCard";
import { ThemeCustomizerModal } from "@/components/ThemeCustomizerModal";
import { HallOfFame } from "@/components/HallOfFame";
import { TournamentsSection } from "@/components/TournamentsSection";
import { ProvidersSection } from "@/components/ProvidersSection";
import { useAuthUI } from "@/context/AuthUIContext";
import { useDeposit } from "@/context/DepositContext";
import { useT } from "@/lib/i18n/I18nProvider";
import { LOBBY_TOURNAMENTS_SECTION_ITEMS } from "@/app/data/lobbyMockData";
import type { LobbyContent } from "@/lib/api/lobby";

/** viewAllHref ของ glass บางส่วนชี้ /games ซึ่งยังไม่มีหน้าใน black-purple — ไม่แสดงลิงก์ในกรณีนี้ */
function viewAllLink(href: string): string | null {
  return href.startsWith("/games") ? null : href;
}

export function HomePageClient({ content }: { content: LobbyContent }) {
  const t = useT("home");
  const router = useRouter();
  const { openLogin, openRegister } = useAuthUI();
  const { openDeposit, openWithdraw } = useDeposit();
  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);
  const [activeTheme, setActiveTheme] = useState("black-purple");

  const { banners, games } = content;
  const heroItems = banners.peek.length > 0 ? banners.peek : banners.promoCarousel;

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-white">
      {/* 1. Header Bar */}
      <HeaderBar
        onOpenLogin={openLogin}
        onOpenRegister={openRegister}
        onOpenTheme={() => setIsThemeModalOpen(true)}
        onOpenDeposit={openDeposit}
        onOpenWithdraw={openWithdraw}
        activeCat="home"
        onSelectCat={() => {}}
      />

      <CategoryNav />

      {/* 2. Hero Carousel Banner */}
      <HeroSection items={heroItems} />

      {/* 3. Marquee Announcement */}
      <MarqueeTicker messages={content.announcements} />

      {/* 4. Game Lobby Section with Sidebar (Mobile First - includes Most Online Section) */}
      <GameLobbySection content={content} />

      {/* PWA: ชวนเพิ่มลงหน้าจอหลัก (มือถือเท่านั้น) */}
      <div className="px-4 lg:hidden">
        <HomeScreenShortcutPromo className="mt-8 sm:mt-10" />
      </div>

      {/* 5. Main Content Layout Grid (Desktop Only) */}
      <main className="hidden md:block flex-1 w-full max-w-[1440px] mx-auto px-4 lg:px-6 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
          {/* Main Feed Column (75%) */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-6">
            {/* Most Online Section */}
            <MostOnlineSection items={content.mostOnline} />

            {/* Quick Action Promo & Referral Cards */}
            <QuickActionCards />

            {/* Game sections จาก lobby API */}
            {games.sections.map((section, sectionIndex) => {
              const title = section.titleKey ? t(section.titleKey) : section.title;
              const viewAll = viewAllLink(section.viewAllHref);
              const isProviderSection = section.id === "section-slots";

              return (
                <section key={section.id} className={sectionIndex === 0 ? undefined : "pt-2"}>
                  <div className="mb-4 flex items-center justify-between rounded-xl border-0 bg-[#161616] px-4 py-2.5 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)]">
                    <h2 className="text-base sm:text-lg font-semibold text-white tracking-wide">
                      {title}
                    </h2>
                    {viewAll ? (
                      <Link
                        href={viewAll}
                        className="text-xs sm:text-sm font-semibold text-purple-300 hover:text-white underline cursor-pointer"
                      >
                        ดูทั้งหมด
                      </Link>
                    ) : null}
                  </div>

                  {isProviderSection ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                      {section.games.map((game) => (
                        <Link key={game.id} href={game.href} className="block min-w-0">
                          <ProviderCard
                            provider={{
                              id: game.id,
                              name: game.title,
                              href: game.href,
                              logoSrc: game.coverSrc,
                            }}
                          />
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3.5">
                      {section.games.map((game, index) => (
                        <GameCard key={game.id} game={game} featured={sectionIndex === 0 && index === 0} />
                      ))}
                    </div>
                  )}
                </section>
              );
            })}
          </div>

          {/* Right Sidebar Widgets Column (25%) */}
          <div className="lg:col-span-4 xl:col-span-3">
            <div className="sticky top-20 space-y-4">
              <JackpotSidebar tournaments={content.tournaments} promotions={banners.promoCarousel} />
            </div>
          </div>
        </div>
      </main>

      {/* Hall of Fame Section (ต่อด้านล่าง ก่อน Footer) */}
      <section className="w-full max-w-[1440px] mx-auto px-2 sm:px-4 lg:px-6 py-4 space-y-2">
        <HallOfFame datasets={content.hallOfFame} />
        <TournamentsSection items={LOBBY_TOURNAMENTS_SECTION_ITEMS} />
        <ProvidersSection />
      </section>

      {/* 6. Footer */}
      <Footer />

      {/* 7. Floating Controls (Theme FAB & Live Chat) — ปุ่มแชทไปหน้า /support เหมือน glass (CosmicFooter) */}
      <FloatingControls
        onOpenTheme={() => setIsThemeModalOpen(true)}
        onOpenChat={() => router.push("/support")}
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
