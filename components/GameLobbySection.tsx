"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "@/lib/i18n/navigation";
import { useRouter } from "@/lib/i18n/navigation";
import {
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Heart,
  Flame,
  UsersRound,
  TrendingUp,
} from "lucide-react";
import {
  TabKey,
  CategoryKey,
  LobbyGame as Game,
  LOBBY_TABS as tabs,
  LOBBY_CATEGORIES as categories,
  LOBBY_GAMES as games,
  getGamesForProvider,
} from "@/data";
import { MostOnlineSection } from "./MostOnlineSection";
import { ProviderGameListCard } from "@/components/gaming/ProviderGameListCard";
import { resolveLobbyGameHref } from "@/lib/gamingRoutes";

function formatNumber(value?: number) {
  return new Intl.NumberFormat("en-US").format(value ?? 0);
}

// 1. การ์ดค่ายเกมในหน้ารวม (มือถือ grid-cols-3)
function GameCard({
  game,
  onClick,
  isDrillable,
  index = 0,
}: {
  game: Game;
  onClick?: () => void;
  isDrillable?: boolean;
  index?: number;
}) {
  const [liked, setLiked] = useState(false);
  return (
    <article
      className="m-fade-up min-w-0"
      style={{ ["--i" as string]: Math.min(index, 8) }}
    >
      <div
        onClick={onClick}
        className={[
          "game-media-thumb group relative aspect-[142/188] bg-[#161616] border-0 shadow-[0_2px_10px_rgba(0,0,0,0.4)] transition-all duration-300 transform",
          isDrillable
            ? "cursor-pointer group-hover:scale-[1.03] group-hover:-translate-y-1 group-hover:shadow-[0_12px_24px_rgba(249,201,60,0.3)] active:scale-95"
            : "group-hover:scale-[1.03] group-hover:-translate-y-1 group-hover:shadow-[0_12px_24px_rgba(0,0,0,0.6)]",
        ].join(" ")}
      >
        <Image
          src={game.image}
          alt={game.title}
          fill
          sizes="(max-width: 767px) 33vw, 220px"
          className="object-cover transition duration-300 group-hover:scale-[1.04]"
        />

        {game.badge && (
          <span
            className={[
              "absolute left-1 sm:left-2 top-1 sm:top-2 rounded-md px-1.5 sm:px-2.5 py-0.5 text-[9px] sm:text-[10px] font-semibold text-white z-10 shadow-sm",
              game.badge === "ใหม่" ? "bg-[#16a943]" : "bg-[#ef1519]",
            ].join(" ")}
          >
            {game.badge}
          </span>
        )}

        <button
          type="button"
          aria-label={`เพิ่ม ${game.title} เป็นเกมโปรด`}
          onClick={(e) => {
            e.stopPropagation();
            setLiked((v) => !v);
          }}
          className="absolute right-1 sm:right-2 top-1 sm:top-2 grid h-5 w-5 sm:h-6 sm:w-6 place-items-center rounded-full bg-black/40 backdrop-blur-sm cursor-pointer hover:bg-black/70 transition-colors z-10 m-press"
        >
          <Heart
            className={`h-3 w-3 sm:h-3.5 sm:w-3.5 transition-colors ${liked ? "fill-[#f9c93c] text-[#f9c93c] m-heart-pop" : "text-white/80"}`}
          />
        </button>

        {/* Hover hint badge for drillable providers */}
        {isDrillable && (
          <div className="absolute inset-x-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex justify-center pointer-events-none">
            <span className="flex items-center gap-0.5 rounded-md bg-purple-600/90 px-2 py-0.5 text-[11px] font-black text-white shadow-lg backdrop-blur-md">
              เข้าดูเกม <ChevronRight className="h-3 w-3" />
            </span>
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 flex items-center justify-end gap-1 bg-gradient-to-t from-black/90 via-black/50 to-transparent px-1 sm:px-2 pb-1 sm:pb-2 pt-5 text-[9px] sm:text-[10px] font-bold">
          <UsersRound className="h-3 sm:h-3.5 w-3 sm:w-3.5 text-white/90" />
          {game.trend === "up" ? (
            <TrendingUp className="h-3 w-3 text-[#16cf81]" />
          ) : (
            <TrendingUp className="h-3 w-3 rotate-180 text-[#ff4444]" />
          )}
          <span className={game.trend === "up" ? "text-[#19d98a]" : "text-[#ff4d4d]"}>
            {formatNumber(game.value ?? game.players)}
          </span>
        </div>
      </div>

      <h3
        onClick={onClick}
        className={[
          "mt-1 sm:mt-1.5 line-clamp-1 text-center text-[11px] sm:text-[12px] md:text-[13px] font-semibold leading-[15px] sm:leading-[17px] text-[#efefef]",
          isDrillable ? "cursor-pointer hover:text-purple-300 transition-colors" : "",
        ].join(" ")}
      >
        {game.title}
      </h3>
    </article>
  );
}

const DRILLABLE_CATEGORIES: CategoryKey[] = ["slot", "casino", "sport", "fish", "card"];

export function GameLobbySection() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabKey>("hot");
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("home");
  const [sidebarCompact, setSidebarCompact] = useState(false);
  const [showAll, setShowAll] = useState(false);

  // State สำหรับค่ายเกมที่เลือกเข้าไปดูด้านใน
  const [selectedProvider, setSelectedProvider] = useState<Game | null>(null);
  const [showAllProviderGames, setShowAllProviderGames] = useState(false);
  const [providerFavorites, setProviderFavorites] = useState<Set<string>>(new Set());

  // กรองค่ายเกมตาม Category
  const filteredGames = useMemo(() => {
    return games.filter((game) => {
      if (activeCategory !== "home") {
        return game.category === activeCategory;
      }

      const matchesTab =
        activeTab === "hot"
          ? game.hot
          : activeTab === "recent"
            ? game.recent
            : game.favorite;

      return matchesTab;
    });
  }, [activeTab, activeCategory]);

  const visibleGames = showAll ? filteredGames : filteredGames.slice(0, 10);

  // รายการเกมภายในค่ายที่เลือก (แสดง 3 คอลัมน์)
  const providerGames = useMemo(() => {
    if (!selectedProvider) return [];
    return getGamesForProvider(selectedProvider.title, selectedProvider.category);
  }, [selectedProvider]);

  const visibleProviderGames = showAllProviderGames
    ? providerGames
    : providerGames.slice(0, 9);

  return (
    <section className="md:hidden w-full bg-[#0b0b0b] text-white select-none">
      <div className="mx-auto flex w-full max-w-[1440px] items-start gap-1.5 sm:gap-2 px-2 sm:px-3 pb-4 pt-1 md:gap-4 md:px-6">
        {/* Sidebar (Sticky) */}
        <aside
          className={[
            "shrink-0 sticky top-2 sm:top-3 z-30 self-start transition-all duration-300 max-h-[calc(100dvh-16px)] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
            sidebarCompact ? "w-[44px] sm:w-[54px]" : "w-[58px] min-[390px]:w-[62px] sm:w-[76px]",
            "md:w-[92px]",
          ].join(" ")}
        >
          <button
            type="button"
            onClick={() => setSidebarCompact((v) => !v)}
            className="mb-1 sm:mb-2 grid h-5 sm:h-7 w-full place-items-center rounded-xl border-0 bg-[#161616] text-purple-300 cursor-pointer hover:bg-[#1e1e1e] active:scale-95 transition-all"
            aria-label="ย่อหรือขยายเมนูหมวดหมู่"
          >
            {sidebarCompact ? (
              <ChevronDown className="h-3.5 sm:h-4 w-3.5 sm:w-4 text-purple-300" />
            ) : (
              <ChevronUp className="h-3.5 sm:h-4 w-3.5 sm:w-4 text-purple-300" />
            )}
          </button>

          <div className="space-y-1 sm:space-y-2">
            {categories.map((cat) => {
              const { key, label, icon } = cat as any;
              const Icon = (cat as any).Icon;
              const active = activeCategory === key;
              const isLottery = key === "lotto" || key === "lottery";

              const content = (
                <>
                  {icon ? (
                    <div className="relative h-5 w-5 sm:h-7 sm:w-7 shrink-0 transition-transform">
                      <Image
                        src={icon}
                        alt={label}
                        fill
                        className={[
                          "object-contain transition-all",
                          active
                            ? "scale-110 drop-shadow-[0_2px_4px_rgba(30,30,30,0.35)]"
                            : "opacity-85 group-hover:opacity-100 group-hover:scale-105",
                        ].join(" ")}
                      />
                    </div>
                  ) : Icon ? (
                    <Icon
                      className={[
                        "h-[18px] sm:h-6 w-[18px] sm:w-6 transition-transform",
                        active ? "scale-110" : "text-purple-300/80",
                      ].join(" ")}
                      strokeWidth={1.7}
                    />
                  ) : null}

                  {!sidebarCompact && (
                    <span
                      className={[
                        "mt-0.5 block text-[9.5px] sm:text-[11px] md:text-[12px] font-semibold leading-none whitespace-nowrap",
                        active ? "" : "text-white/90",
                      ].join(" ")}
                    >
                      {label}
                    </span>
                  )}
                </>
              );

              const btnClass = [
                "relative flex w-full flex-col items-center justify-center cursor-pointer",
                active
                  ? "control-outline control-outline--sidebar m-pop-soft"
                  : "h-[52px] sm:h-[64px] overflow-hidden rounded-[14px] sm:rounded-2xl border border-transparent px-0.5 sm:px-1 bg-[var(--surface-2)] text-white/85 hover:bg-[var(--surface-4)] transition-all active:scale-95",
              ].join(" ");

              if (isLottery) {
                return (
                  <Link key={key} href="/lottery" className={btnClass}>
                    {content}
                  </Link>
                );
              }

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setActiveCategory(key);
                    setSelectedProvider(null);
                    setShowAll(false);
                    setShowAllProviderGames(false);
                  }}
                  className={btnClass}
                >
                  {content}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setSidebarCompact((v) => !v)}
            className="mt-1 sm:mt-2 grid h-5 sm:h-7 w-full place-items-center rounded-xl border-0 bg-[#161616] text-purple-300 cursor-pointer hover:bg-[#1e1e1e] active:scale-95 transition-all hover:text-white"
            aria-label="ย่อหรือขยายเมนูหมวดหมู่"
          >
            <ChevronDown className="h-3.5 sm:h-4 w-3.5 sm:w-4 text-purple-300" />
          </button>
        </aside>

        {/* Content */}
        <div className="min-w-0 flex-1">
          {/* กรณีที่กำลังดูเกมด้านในค่าย (แสดงผลเป็น 3 แถว / grid-cols-3) */}
          {selectedProvider ? (
            <div>
              {/* Header ค่ายเกม พร้อมปุ่มย้อนกลับ */}
              <div className="mb-2 flex items-center justify-between gap-2 border-b border-white/[0.06] pb-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedProvider(null);
                    setShowAllProviderGames(false);
                  }}
                  className="flex shrink-0 items-center gap-0.5 rounded-lg border-0 bg-[var(--surface-2)] px-2 py-1.5 text-[11px] font-bold text-zinc-300 transition active:scale-95 hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                  กลับ
                </button>
                <h2 className="min-w-0 flex-1 truncate text-center text-sm font-black uppercase tracking-wide text-[var(--accent-primary)]">
                  {selectedProvider.title}
                </h2>
                <span className="shrink-0 text-[10px] font-bold text-zinc-500">{providerGames.length}</span>
              </div>

              {/* Grid เกมในค่าย — 3 คอลัมน์ (layout อ้างอิง lobby) */}
              {visibleProviderGames.length > 0 ? (
                <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5">
                  {visibleProviderGames.map((game, idx) => (
                    <ProviderGameListCard
                      key={game.id}
                      game={game}
                      providerLabel={selectedProvider.title}
                      favorite={providerFavorites.has(game.id) || Boolean(game.favorite)}
                      onToggleFavorite={() => {
                        setProviderFavorites((prev) => {
                          const next = new Set(prev);
                          if (next.has(game.id)) next.delete(game.id);
                          else next.add(game.id);
                          return next;
                        });
                      }}
                      index={idx}
                    />
                  ))}
                </div>
              ) : (
                <div className="grid min-h-[200px] place-items-center rounded-3xl border-0 bg-[#161616] text-xs sm:text-sm text-white/40">
                  ยังไม่มีเกมในค่ายนี้
                </div>
              )}

              {/* ปุ่มดูทั้งหมดภายในค่าย */}
              {providerGames.length > 9 && (
                <button
                  type="button"
                  onClick={() => setShowAllProviderGames((v) => !v)}
                  className="mt-3 sm:mt-4 h-9 sm:h-11 w-full rounded-full border-0 bg-[#161616] text-[13px] sm:text-[15px] font-semibold text-purple-300 transition hover:bg-[#1e1e1e] hover:text-white active:scale-98 cursor-pointer"
                >
                  {showAllProviderGames ? (
                    <span className="flex items-center justify-center gap-1.5">
                      แสดงน้อยลง <ChevronUp className="h-4 w-4" />
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-1.5">
                      ดูทั้งหมด ({providerGames.length} เกม) <ChevronDown className="h-4 w-4" />
                    </span>
                  )}
                </button>
              )}
            </div>
          ) : (
            /* หน้ารวมค่ายเกมปกติ (มือถือ grid-cols-3) */
            <>
              {activeCategory === "home" && (
                <>
                  {/* Tabs */}
                  <div className="mb-1.5 sm:mb-3 rounded-full border-0 bg-[#161616] p-1">
                    <div
                      className="m-tab-slider [--tab-gap:0.25rem] sm:[--tab-gap:0.375rem]"
                      style={{
                        ["--tabs" as string]: tabs.length,
                        ["--tab-index" as string]: Math.max(0, tabs.findIndex((t) => t.key === activeTab)),
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="m-tab-slider__thumb gold-tab gold-tab--pill-tab"
                      />
                      {tabs.map((tab) => {
                        const active = activeTab === tab.key;
                        return (
                          <button
                            key={tab.key}
                            type="button"
                            onClick={() => {
                              setActiveTab(tab.key);
                              setShowAll(false);
                            }}
                            className={[
                              "m-tab-slider__item m-press h-8 sm:h-10 rounded-full border-0 text-[12px] sm:text-[14px] font-bold whitespace-nowrap cursor-pointer transition-colors",
                              active ? "text-[var(--cta-gold-fg)]" : "lobby-tab-inactive",
                            ].join(" ")}
                          >
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Section title */}
                  <div className="mb-2 flex h-9 items-center rounded-xl border-0 bg-[#161616] px-2.5 sm:mb-2.5 sm:h-11 sm:px-4">
                    <Flame className="mr-1 sm:mr-2 h-4 sm:h-5 w-4 sm:w-5 fill-[var(--gold-500)] text-[var(--text-gold)]" />
                    <h2 className="truncate text-[13px] sm:text-[16px] md:text-[18px] font-semibold text-white">
                      {activeTab === "hot"
                        ? "50 เกมฮิตช่วงนี้"
                        : activeTab === "recent"
                          ? "เกมที่เล่นล่าสุด"
                          : "เกมโปรดของคุณ"}
                    </h2>
                  </div>
                </>
              )}

              {/* Game grid (มือถือ 3 คอลัมน์ — ตรงกับ sidebar lobby) */}
              {visibleGames.length > 0 ? (
                <div
                  key={`${activeCategory}-${activeTab}`}
                  className="grid grid-cols-3 gap-x-1.5 sm:gap-x-2 gap-y-2 sm:gap-y-3"
                >
                  {visibleGames.map((game, index) => {
                    const isDrillable = DRILLABLE_CATEGORIES.includes(game.category);
                    return (
                      <GameCard
                        key={game.id}
                        game={game}
                        index={index}
                        isDrillable={isDrillable}
                        onClick={() => {
                          if (!isDrillable) return;
                          const href = resolveLobbyGameHref(game);
                          if (href) {
                            router.push(href);
                            return;
                          }
                          setSelectedProvider(game);
                          setShowAllProviderGames(false);
                        }}
                      />
                    );
                  })}
                </div>
              ) : (
                <div className="grid min-h-[240px] sm:min-h-[280px] place-items-center rounded-3xl border-0 bg-[#161616] text-xs sm:text-sm text-white/40">
                  ยังไม่มีเกมในหมวดนี้
                </div>
              )}

              {filteredGames.length > 6 && (
                <button
                  type="button"
                  onClick={() => setShowAll((v) => !v)}
                  className="mt-3 sm:mt-4 h-9 sm:h-11 w-full rounded-full border-0 bg-[#161616] text-[13px] sm:text-[15px] font-semibold text-purple-300 transition hover:bg-[#1e1e1e] hover:text-white active:scale-98 cursor-pointer"
                >
                  {showAll ? "แสดงน้อยลง" : "แสดงทั้งหมด"}
                </button>
              )}
            </>
          )}

          {/* Most Online Section (6 Items) - อยู่ต่อด้านล่าง Game Lobby ไม่กินพื้นที่ Sidebar */}
          <div className="mt-3 sm:mt-5">
            <MostOnlineSection />
          </div>
        </div>
      </div>
    </section>
  );
}
