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
import { LobbyProviderDrilldown } from "./LobbyProviderDrilldown";
import type { GamingCategoryId } from "@/lib/gamingCategories";

/** ไอคอน sidebar ของ black-purple ต่อ id หมวด (หมวดและลิงก์มาจาก CATEGORIES_DATA ของ glass) */
const SIDEBAR_ICON: Record<CategoryId, string> = {
  home: "/sidebar-icon/home.webp",
  slots: "/sidebar-icon/slot.webp",
  casino: "/sidebar-icon/casino.webp",
  sports: "/sidebar-icon/sport.webp",
  lottery: "/sidebar-icon/lotto.webp",
  fishing: "/sidebar-icon/fishing.webp",
  cards: "/sidebar-icon/table.webp",
};

const COVER_TONE_GRADIENT: Record<CoverTone, string> = {
  indigo: "from-indigo-900 to-indigo-950",
  rose: "from-rose-900 to-rose-950",
  emerald: "from-emerald-900 to-emerald-950",
  amber: "from-amber-900 to-amber-950",
  sky: "from-sky-900 to-sky-950",
  violet: "from-violet-900 to-violet-950",
};

/** หมวดที่มีค่ายเกม → drilldown ในหน้าเดิม (home/lottery ไม่มีค่าย) */
const DRILLDOWN_CATEGORY: Partial<Record<CategoryId, GamingCategoryId>> = {
  casino: "casino",
  slots: "slot",
  fishing: "fish",
  sports: "sport",
  cards: "card",
};

/** จำนวนการ์ดต่อ section ก่อนกด "แสดงทั้งหมด" (3 คอลัมน์ × 3 แถว) */
const COLLAPSED_COUNT = 9;

// การ์ดเกม/ค่ายในหน้ารวม (มือถือ grid-cols-3) — กดแล้วไปที่ game.href (หน้าเล่นหรือหน้าค่าย) ตามข้อมูลจาก API
function GameCard({ game, index = 0 }: { game: GameItem; index?: number }) {
  const t = useT("games");
  const [liked, setLiked] = useState(false);
  return (
    <article className="m-fade-up min-w-0" style={{ ["--i" as string]: Math.min(index, 8) }}>
      <Link href={game.href} className="block no-underline" aria-label={`${game.title} — ${game.provider}`}>
        <div className="game-media-thumb group relative aspect-[142/188] bg-[#121a24] border-0 shadow-[0_2px_10px_rgba(0,0,0,0.4)] transition-all duration-300 transform group-hover:scale-[1.03] group-hover:-translate-y-1 group-hover:shadow-[0_12px_24px_rgba(0,0,0,0.6)]">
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
            className="absolute right-1 sm:right-2 top-1 sm:top-2 grid h-5 w-5 sm:h-6 sm:w-6 place-items-center rounded-full bg-black/40 backdrop-blur-sm cursor-pointer hover:bg-black/70 transition-colors z-10 m-press"
          >
            <Heart
              className={`h-3 w-3 sm:h-3.5 sm:w-3.5 transition-colors ${liked ? "fill-[#f044ae] text-[#f044ae] m-heart-pop" : "text-white/80"}`}
            />
          </button>
        </div>

        <h3 className="mt-1 sm:mt-1.5 line-clamp-1 text-center text-[11px] sm:text-[12px] md:text-[13px] font-semibold leading-[15px] sm:leading-[17px] text-[#efefef]">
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
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  const toggleExpanded = (sectionId: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(sectionId)) next.delete(sectionId);
      else next.add(sectionId);
      return next;
    });
  };

  return (
    <section className="md:hidden w-full bg-[#070c13]/50 text-white select-none">
      <div className="mx-auto flex w-full max-w-[1440px] items-start gap-1.5 sm:gap-2 px-2 sm:px-3 pb-4 pt-1 md:gap-4 md:px-6">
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
              const btnClass = ["tab-btn tab-btn--sidebar no-underline", active ? "active m-pop-soft" : "active:scale-95"].join(" ");

              const content = (
                <>
                    <div className="icon relative h-6 w-6 sm:h-8 sm:w-8 shrink-0 transition-transform">
                      <Image
                        src={SIDEBAR_ICON[cat.id]}
                        alt=""
                        fill
                        className={[
                          "object-contain transition-all",
                          active
                            ? "scale-110 drop-shadow-[0_2px_4px_rgba(30,30,30,0.35)]"
                            : "opacity-85 group-hover:opacity-100 group-hover:scale-105",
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

              if (cat.id !== "home" && !DRILLDOWN_CATEGORY[cat.id]) {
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
        <div className="min-w-0 flex-1">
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
              const isExpanded = expanded.has(section.id);
              const visibleGames = isExpanded ? section.games : section.games.slice(0, COLLAPSED_COUNT);
              const title = section.titleKey ? t(section.titleKey) : section.title;

              return (
                <div key={section.id} className={sectionIndex === 0 ? "" : "mt-4 sm:mt-5"}>
                  {/* Section title */}
                  <div className="mb-2 flex h-9 items-center rounded-xl border-0 bg-[#121a24] px-2.5 sm:mb-2.5 sm:h-11 sm:px-4">
                    <Flame className="mr-1 sm:mr-2 h-4 sm:h-5 w-4 sm:w-5 fill-[var(--gold-500)] text-[var(--text-gold)]" />
                    <h2 className="truncate text-[13px] sm:text-[16px] md:text-[18px] font-semibold text-white">
                      {title}
                    </h2>
                  </div>

                  {visibleGames.length > 0 ? (
                    <div className="grid grid-cols-3 gap-x-1.5 sm:gap-x-2 gap-y-2 sm:gap-y-3">
                      {visibleGames.map((game, index) => (
                        <GameCard key={game.id} game={game} index={index} />
                      ))}
                    </div>
                  ) : (
                    <div className="grid min-h-[120px] place-items-center rounded-3xl border-0 surface text-xs sm:text-sm text-white/40">
                      {t("sections.empty")}
                    </div>
                  )}

                  {section.games.length > COLLAPSED_COUNT && (
                    <button
                      type="button"
                      onClick={() => toggleExpanded(section.id)}
                      aria-expanded={isExpanded}
                      className="mt-3 sm:mt-4 h-9 sm:h-11 w-full rounded-full border-0 bg-[#121a24] text-[13px] sm:text-[15px] font-semibold text-purple-300 transition hover:bg-[#18212c] hover:text-white active:scale-98 cursor-pointer"
                    >
                      {isExpanded ? "แสดงน้อยลง" : "แสดงทั้งหมด"}
                    </button>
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
