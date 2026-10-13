"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "@/lib/i18n/navigation";
import { GamingFilterSidebar, GamingProviderChips, categoryShowsProviderLogos } from "@/components/gaming/GamingFilterSidebar";
import { GamingGameCard } from "@/components/gaming/GamingGameCard";
import { resolveProviderId } from "@/components/gaming/GamingGamesView";
import { getGamesByProvider } from "@/app/data/providerGamesData";
import { useT } from "@/lib/i18n/I18nProvider";
import { getGamingCategory, type GamingCategoryId } from "@/lib/gamingCategories";
import { listProvidersForCategory } from "@/lib/gamingProviders";

interface GamingProvidersViewProps {
  categoryId: GamingCategoryId;
}

/** จำนวนเกมที่แสดงต่อรอบในหน้ารวมสล็อต/ยิงปลา (กดแสดงเพิ่มได้) */
const GAMES_PAGE_SIZE = 60;

/**
 * หน้ารวมหมวด — ซ้าย sidebar ตัวกรอง (โลโก้ค่ายเฉพาะสล็อต/ยิงปลา) · ขวาลิสต์
 * สล็อต/ยิงปลา: ขวาเป็นเกมจากทุกค่าย (getGamesByProvider) · คาสิโน/กีฬา/เกมไพ่: ขวาเป็นการ์ดค่าย (กดเข้าหน้าตามเดิม)
 */
export function GamingProvidersView({ categoryId }: GamingProvidersViewProps) {
  const t = useT("home");
  const meta = getGamingCategory(categoryId);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [shown, setShown] = useState(GAMES_PAGE_SIZE);

  /** ข้อมูลค่ายสล็อตมี key ซ้ำ (featured + grid) — ตัดซ้ำเพื่อไม่ให้เกมและโลโก้ซ้ำ */
  const providers = useMemo(() => {
    if (!meta) return [];
    const seen = new Set<string>();
    return listProvidersForCategory(meta).filter((p) => (seen.has(p.key) ? false : (seen.add(p.key), true)));
  }, [meta]);
  const listsGames = meta ? categoryShowsProviderLogos(meta) : false;

  const allGames = useMemo(() => {
    if (!meta || !listsGames) return [];
    return providers.flatMap((p) =>
      getGamesByProvider(resolveProviderId(meta.id, p.key)).map((game) => ({ game, label: p.title })),
    );
  }, [meta, listsGames, providers]);

  if (!meta) return null;

  const title = t(meta.labelKey);
  const total = listsGames ? allGames.length : providers.length;

  const toggleFav = (id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="gaming-games-layout">
      <GamingFilterSidebar
        meta={meta}
        providers={providers}
        resultCount={total}
        resultUnit={listsGames ? "เกม" : "ค่าย"}
      />

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        {listsGames ? <GamingProviderChips providers={providers} /> : null}
        <h1 className="text-2xl font-black text-[var(--text-primary)] sm:text-3xl">
          {title} <span className="font-extrabold">({total.toLocaleString("en-US")} เกม)</span>
        </h1>

        {listsGames ? (
          <>
            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {allGames.slice(0, shown).map(({ game, label }, idx) => (
                <GamingGameCard
                  key={game.id}
                  game={game}
                  providerLabel={label}
                  favorite={favorites.has(game.id) || Boolean(game.isFavorite)}
                  onToggleFavorite={() => toggleFav(game.id)}
                  index={idx}
                />
              ))}
            </div>
            {shown < allGames.length ? (
              <button
                type="button"
                onClick={() => setShown((n) => n + GAMES_PAGE_SIZE)}
                className="gaming-filter-clear mx-auto mt-2 h-11 w-full max-w-xs cursor-pointer rounded-xl text-sm font-extrabold"
              >
                แสดงเพิ่ม
              </button>
            ) : null}
          </>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {providers.map((entry) => (
              <Link key={entry.key} href={entry.href} className="group block min-w-0 no-underline">
                <div className="game-media-thumb relative aspect-[142/188] w-full bg-[var(--bg-surface)] shadow-[0_4px_16px_rgba(0,0,0,0.4)] transition duration-300 group-hover:-translate-y-1">
                  {entry.image ? (
                    <Image
                      src={entry.image}
                      alt={entry.title}
                      fill
                      sizes="(max-width: 767px) 50vw, 220px"
                      className={`transition group-hover:scale-[1.04] ${
                        entry.navLogo ? "object-contain p-4" : "object-cover"
                      }`}
                    />
                  ) : null}
                </div>
                <p className="mt-1.5 truncate text-center text-[13px] font-semibold text-[var(--text-primary)]">
                  {entry.title}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
