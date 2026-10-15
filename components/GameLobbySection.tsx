"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "@/lib/i18n/navigation";
import { Heart, Flame } from "lucide-react";
import { useT } from "@/lib/i18n/I18nProvider";
import { CATEGORIES_DATA } from "@/app/data/lobbyMockData";
import type { CategoryId, CoverTone, GameItem } from "@/app/types/lobby";
import type { LobbyContent } from "@/lib/api/lobby";
import { MostOnlineSection } from "./MostOnlineSection";
import { ScrollRow } from "./ScrollRow";
import { QuickActionCards } from "./QuickActionCards";
import { HotJackpotRecommend } from "./HotJackpotRecommend";
import { LobbyActivitiesWidget } from "./JackpotSidebar";
import { LobbyProviderDrilldown } from "./LobbyProviderDrilldown";
import type { GamingCategoryId } from "@/lib/gamingCategories";
import { LOBBY_CATEGORY_ICON } from "@/lib/menuIconGold";

const COVER_TONE_GRADIENT: Record<CoverTone, string> = {
  indigo: "from-[#0d1530] to-[#0a1024]",
  rose: "from-rose-900 to-rose-950",
  emerald: "from-emerald-900 to-emerald-950",
  amber: "from-amber-900 to-amber-950",
  sky: "from-sky-900 to-sky-950",
  violet: "from-[#0d1530] to-[#0a1024]",
};

/** หมวดที่มีค่ายเกม → drilldown ในหน้าเดิม (home/lottery ไม่มีค่าย) */
const DRILLDOWN_CATEGORY: Partial<Record<CategoryId, GamingCategoryId>> = {
  casino: "casino",
  slots: "slot",
  fishing: "fish",
  sports: "sport",
  cards: "card",
};


// การ์ดเกม/ค่ายในหน้ารวม (มือถือ grid-cols-3) — กดแล้วไปที่ game.href (หน้าเล่นหรือหน้าค่าย) ตามข้อมูลจาก API
function GameCard({ game, index = 0 }: { game: GameItem; index?: number }) {
  const t = useT("games");
  const [liked, setLiked] = useState(false);
  return (
    <article className="m-fade-up min-w-0" style={{ ["--i" as string]: Math.min(index, 8) }}>
      <Link href={game.href} className="block no-underline" aria-label={`${game.title} — ${game.provider}`}>
        <div className="game-media-thumb group relative aspect-[142/188] bg-[var(--bg-surface)] border-0 shadow-[0_2px_10px_rgba(0,0,0,0.4)] transition-all duration-300 transform group-hover:scale-[1.03] group-hover:-translate-y-1 group-hover:shadow-[0_12px_24px_rgba(0,0,0,0.6)]">
          {game.coverSrc ? (
            <Image
              src={game.coverSrc}
              alt={game.title}
              fill
              sizes="(max-width: 767px) 33vw, 220px"
              className="object-cover transition duration-300 group-hover:scale-[1.04]"
            />
          ) : (
            <div
              className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br ${
                COVER_TONE_GRADIENT[game.coverTone ?? "indigo"]
              }`}
              aria-hidden="true"
            >
              <span className="text-4xl font-black text-white/70">
                {game.title.charAt(0).toUpperCase()}
              </span>
            </div>
          )}

          {game.badge && (
            <span className="absolute left-1 sm:left-2 top-1 sm:top-2 rounded-md bg-[#ef1519] px-1.5 sm:px-2.5 py-0.5 text-[9px] sm:text-[10px] font-semibold text-white z-10 shadow-sm">
              {game.badge}
            </span>
          )}

          <button
            type="button"
            aria-label={liked ? t("providerGames.favoriteRemove") : t("providerGames.favoriteAdd")}
            aria-pressed={liked}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setLiked((v) => !v);
            }}
            className="absolute right-1 sm:right-2 top-1 sm:top-2 grid h-5 w-5 sm:h-6 sm:w-6 place-items-center rounded-full bg-black/40 cursor-pointer hover:bg-black/70 transition-colors z-10 m-press"
          >
            <Heart
              className={`h-3 w-3 sm:h-3.5 sm:w-3.5 transition-colors ${liked ? "fill-[#f044ae] text-[#f044ae] m-heart-pop" : "text-white/80"}`}
            />
          </button>
        </div>

        <h3 className="mt-1 sm:mt-1.5 line-clamp-1 text-center text-[11px] sm:text-[12px] md:text-[13px] font-semibold leading-[15px] sm:leading-[17px] text-[var(--text-primary)]">
          {game.title}
        </h3>
      </Link>
    </article>
  );
}

interface GameLobbySectionProps {
  /** เนื้อหา lobby ที่โหลดฝั่ง server (loadLobbyContent) */
  content: LobbyContent;
}

export function GameLobbySection({ content }: GameLobbySectionProps) {
  const t = useT("home");
  const [activeCategory, setActiveCategory] = useState<CategoryId>("home");
  const [providerKey, setProviderKey] = useState<string | null>(null);
  const drilldownCategory = DRILLDOWN_CATEGORY[activeCategory];

  const selectCategory = (id: CategoryId) => {
    // กดแท็บเดิมซ้ำ = กลับไปรายการค่าย
    setActiveCategory(id);
    setProviderKey(null);
  };

  return (
    <section className="md:hidden w-full bg-[color-mix(in_srgb,var(--bg-app)_5%,transparent)]0 text-white select-none">
      <div className="mx-auto flex w-full max-w-[var(--lobby-content-max)] items-start gap-3.5 sm:gap-4 px-2.5 sm:px-3 pb-4 pt-1 md:gap-4 md:px-6">
        {/* Sidebar (Sticky) */}
        <aside
          className={[
            "shrink-0 sticky top-[calc(var(--mobile-chrome-height,56px)+8px)] z-30 self-start transition-all duration-300 max-h-[calc(100dvh-var(--mobile-chrome-height,56px)-96px)] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
            "w-[66px] min-[390px]:w-[72px] sm:w-[86px]",
            "md:w-[92px]",
          ].join(" ")}
        >
          <nav className="space-y-1 sm:space-y-2" aria-label={t("categoryNav.ariaLabel")}>
            {CATEGORIES_DATA.map((cat) => {
              const active = activeCategory === cat.id;
              const label = t(cat.labelKey);
              const btnClass = ["tab-btn tab-btn--sidebar no-underline", active ? "active" : ""].join(" ");

              const content = (
                <>
                    <div className="icon relative h-6 w-6 sm:h-8 sm:w-8 shrink-0">
                      <Image
                        src={LOBBY_CATEGORY_ICON[cat.id]}
                        alt=""
                        fill
                        className={[
                          "object-contain transition-all",
                          active ? "" : "opacity-85 group-hover:opacity-100",
                        ].join(" ")}
                      />
                    </div>
                    <span
                        className={[
                          "label",
                          "mt-0.5 block text-[10.5px] sm:text-[12px] md:text-[13px] font-semibold leading-none whitespace-nowrap",
                          active ? "" : "text-white/90",
                        ].join(" ")}
                      >
                        {label}
                      </span>
                </>
              );

              // ทุกหมวดนอกจาก home เปลี่ยน route ไปหน้าหมวด (ไม่ drilldown ในหน้าเดิมแล้ว)
              if (cat.id !== "home") {
                return (
                  <Link
                    key={cat.id}
                    href={cat.href}
                    className={btnClass}
                    aria-current={active ? "page" : undefined}
                  >
                    {content}
                  </Link>
                );
              }

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => selectCategory(cat.id)}
                  className={btnClass}
                  aria-pressed={active}
                >
                  {content}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Content */}
        <div className="min-w-0 flex-1 pl-1 sm:pl-1.5">
          {!drilldownCategory && (
            <div className="mb-4 space-y-4">
              {/* มือถือซ่อนการ์ด HOT PROMO / QUEST / ชวนเพื่อน และกิจกรรมที่น่าสนใจ */}
              <div className="hidden">
                <QuickActionCards />
              </div>
              <HotJackpotRecommend data={content.hotJackpots} />
              <div className="hidden">
                <LobbyActivitiesWidget tournaments={content.tournaments} />
              </div>
            </div>
          )}
          {drilldownCategory ? (
            <LobbyProviderDrilldown
              categoryId={drilldownCategory}
              providerKey={providerKey}
              onSelectProvider={setProviderKey}
            />
          ) : content.games.sections.length === 0 ? (
            <div className="grid min-h-[240px] sm:min-h-[280px] place-items-center rounded-3xl border-0 surface text-xs sm:text-sm text-white/40">
              {t("sections.empty")}
            </div>
          ) : (
            content.games.sections.map((section, sectionIndex) => {
              const visibleGames = section.games;
              const title = section.titleKey ? t(section.titleKey) : section.title;

              return (
                <div key={section.id} className={sectionIndex === 0 ? "" : "mt-4 sm:mt-5"}>
                  {/* Section title */}
                  <div className="card-head mb-2 flex h-9 items-center rounded-md border-0 bg-[var(--bg-surface)] px-2.5 sm:mb-2.5 sm:h-11 sm:px-4">
                    <Flame className="mr-1 sm:mr-2 h-4 sm:h-5 w-4 sm:w-5 fill-[var(--gold-500)] text-[var(--text-gold)]" />
                    <h2 className="truncate text-[13px] sm:text-[16px] md:text-[18px] font-semibold text-white">
                      {title}
                    </h2>
                  </div>

                  {visibleGames.length > 0 ? (
                    <ScrollRow mobileRow gridClassName="">
                      {visibleGames.map((game, index) => (
                        <GameCard key={game.id} game={game} index={index} />
                      ))}
                    </ScrollRow>
                  ) : (
                    <div className="grid min-h-[120px] place-items-center rounded-3xl border-0 surface text-xs sm:text-sm text-white/40">
                      {t("sections.empty")}
                    </div>
                  )}

                </div>
              );
            })
          )}

          {!drilldownCategory && (

            <div className="mt-3 sm:mt-5">

              <MostOnlineSection items={content.mostOnline} />

            </div>

          )}
        </div>
      </div>
    </section>
  );
}
