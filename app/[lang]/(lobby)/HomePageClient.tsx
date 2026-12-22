"use client";

import { useCosmicDesign } from "@/lib/theme";
import React from "react";
import Link from "@/lib/i18n/navigation";
import { HeroSection } from "@/components/HeroBanner";
import { GameLobbySection } from "@/components/GameLobbySection";
import { HomeScreenShortcutPromo } from "@/app/components/home/HomeScreenShortcutPromo";
import { MarqueeTicker } from "@/components/MarqueeTicker";
import { QuickActionCards } from "@/components/QuickActionCards";
import { HotJackpotRecommend } from "@/components/HotJackpotRecommend";
import { MostOnlineSection } from "@/components/MostOnlineSection";
import { LobbyActivitiesWidget, LobbyPromotionsWidget } from "@/components/JackpotSidebar";
import { GameCard } from "@/components/GameCard";
import { ProviderCard } from "@/components/ProviderCard";
import { ScrollRow } from "@/components/ScrollRow";
import { HallOfFame } from "@/components/HallOfFame";
import { ProvidersSection } from "@/components/ProvidersSection";
import { Reveal } from "@/components/motion/Reveal";
import { useT } from "@/lib/i18n/I18nProvider";
import type { LobbyContent } from "@/lib/api/lobby";

/** viewAllHref ของ glass บางส่วนชี้ /games ซึ่งยังไม่มีหน้าใน black-purple — ไม่แสดงลิงก์ในกรณีนี้ */
function viewAllLink(href: string | undefined): string | null {
  return !href || href.startsWith("/games") ? null : href;
}

/**
 * เนื้อหากลางหน้าแรก (hero · marquee · เกม · Hall of Fame) — header/nav/footer อยู่ใน LobbyShell ที่คงอยู่ข้ามหมวด
 */
export function HomePageBody({ content, children }: React.PropsWithChildren<{ content: LobbyContent }>) {
  const t = useT("home");
  const cosmic = useCosmicDesign();
  if (cosmic) return <GameLobbySection content={content}>{children}</GameLobbySection>;
  const { games } = content;

  return (
    <>
      {/* 2. Hero Carousel Banner */}
      <HeroSection />

      {/* 3. Marquee Announcement */}
      <MarqueeTicker messages={content.announcements} />

      {/* 4. Game Lobby Section with Sidebar (Mobile First - includes Most Online Section) */}
      <GameLobbySection content={content} />

      {/* PWA: ชวนเพิ่มลงหน้าจอหลัก (มือถือเท่านั้น) */}
      <div className="px-3 lg:hidden">
        <HomeScreenShortcutPromo className="mt-8 sm:mt-10" />
      </div>

      {/* 5. Main Content Layout Grid (Desktop Only) */}
      <main className="hidden md:block flex-1 w-full max-w-[var(--lobby-content-max)] mx-auto px-4 lg:px-6 py-4 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
          {/* คอลัมน์หลัก: ทางลัด + แนะนำเกมแตกดี + ฟีดเกม */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-6">
            <div className="space-y-4">
              <QuickActionCards />
              <HotJackpotRecommend data={content.hotJackpots} />
            </div>

            <Reveal>
              <MostOnlineSection items={content.mostOnline} />
            </Reveal>

            {/* Game sections จาก lobby API */}
            {games.sections.map((section, sectionIndex) => {
              const title = section.titleKey ? t(section.titleKey) : section.title;
              const viewAll = viewAllLink(section.viewAllHref);
              const isProviderSection = section.id === "section-slots";

              return (
                <Reveal key={section.id}>
                <section className={sectionIndex === 0 ? undefined : "pt-2"}>
                  <div className="card-head mb-4 flex items-center justify-between rounded-md border-0 bg-[var(--bg-surface)] px-4 py-2.5 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)]">
                    <h2 className="text-base sm:text-lg font-semibold text-white tracking-wide">
                      {title}
                    </h2>
                    {viewAll ? (
                      <Link
                        href={viewAll}
                        className="text-xs sm:text-sm font-semibold text-zinc-400 hover:text-zinc-200 underline cursor-pointer"
                      >
                        ดูทั้งหมด
                      </Link>
                    ) : null}
                  </div>

                  {isProviderSection ? (
                    <ScrollRow gridClassName="grid-cols-3 gap-3 sm:grid-cols-4">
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
                    </ScrollRow>
                  ) : (
                    <ScrollRow gridClassName="grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
                      {section.games.map((game) => (
                        <GameCard key={game.id} game={game} />
                      ))}
                    </ScrollRow>
                  )}
                </section>
                </Reveal>
              );
            })}
          </div>

          {/* รางขวาเดียว (sticky): กิจกรรม + โปรโมชั่น — ไม่เหลือช่องว่างระหว่างแผง */}
          <aside className="space-y-4 self-start lg:sticky lg:top-[6.5rem] lg:col-span-4 xl:col-span-3">
            <LobbyActivitiesWidget tournaments={content.tournaments} />
            <LobbyPromotionsWidget />
          </aside>
        </div>
      </main>

      {/* Hall of Fame Section (ต่อด้านล่าง ก่อน Footer) */}
      <section className="w-full max-w-[var(--lobby-content-max)] mx-auto px-2 sm:px-4 lg:px-6 py-4 space-y-2">
        <Reveal>
          <HallOfFame datasets={content.hallOfFame} />
        </Reveal>
        <Reveal>
          <ProvidersSection />
        </Reveal>
      </section>
    </>
  );
}
