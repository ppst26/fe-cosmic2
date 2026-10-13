"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ChevronLeft } from "lucide-react";
import { useT } from "@/lib/i18n/I18nProvider";
import { getGamingCategory, type GamingCategoryId } from "@/lib/gamingCategories";
import { listProvidersForCategory } from "@/lib/gamingProviders";
import { resolveCategoryProviderId } from "@/lib/categoryProviderPaths";
import { getGamesByProvider } from "@/app/data/providerGamesData";
import { getCasinoTablesByProvider, getSportTypesByProvider } from "@/app/data/lobbySubGames";
import { GamingGameCard } from "@/components/gaming/GamingGameCard";

interface LobbyProviderDrilldownProps {
  categoryId: GamingCategoryId;
  /** ค่ายที่เปิดอยู่ (null = แสดงรายการค่าย) — คุมจากภายนอกเพื่อให้กดแท็บซ้ำแล้วย้อนกลับได้ */
  providerKey: string | null;
  onSelectProvider: (key: string | null) => void;
}

/** slug ค่าย → providerId สำหรับ getGamesByProvider (เหมือน GamingGamesView) */
function resolveProviderId(categoryId: GamingCategoryId, slug: string): string {
  if (categoryId === "fish") return resolveCategoryProviderId("fishing", slug);
  if (categoryId === "card") return resolveCategoryProviderId("cards", slug);
  if (categoryId === "casino") return resolveCategoryProviderId("casino", slug);
  return slug;
}

/**
 * Drilldown ในหน้าแรก (มือถือ): แท็บหมวด → โลโก้ค่าย → รายชื่อเกมของค่าย
 * สลับเนื้อหาในที่เดิม ไม่เปลี่ยนหน้า
 */
export function LobbyProviderDrilldown({
  categoryId,
  providerKey,
  onSelectProvider,
}: LobbyProviderDrilldownProps) {
  const t = useT("home");
  const meta = getGamingCategory(categoryId);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const providers = useMemo(() => (meta ? listProvidersForCategory(meta) : []), [meta]);
  const provider = providerKey ? (providers.find((p) => p.key === providerKey) ?? null) : null;
  const games = useMemo(
    () => {
      if (!provider) return [];
      // คาสิโนสด/กีฬา: ไม่มีรายการสล็อต — drilldown เป็นโต๊ะ/ประเภทกีฬา
      if (categoryId === "casino") return getCasinoTablesByProvider(provider.key);
      if (categoryId === "sport") return getSportTypesByProvider(provider.key);
      return getGamesByProvider(resolveProviderId(categoryId, provider.key));
    },
    [categoryId, provider],
  );

  if (!meta) return null;

  const title = t(meta.labelKey);

  const toggleFav = (id: string) =>
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  if (provider) {
    return (
      <div key={`games-${provider.key}`} className="m-fade-up">
        <div className="mb-2 flex h-9 items-center gap-1.5 rounded-xl border-0 bg-[var(--bg-surface)] px-1.5 sm:mb-2.5 sm:h-11 sm:px-2.5">
          <button
            type="button"
            onClick={() => onSelectProvider(null)}
            aria-label={`กลับไปรายการค่าย ${title}`}
            className="grid h-7 w-7 shrink-0 cursor-pointer place-items-center rounded-lg border-0 bg-[var(--bg-surface-2)] text-zinc-400 transition active:scale-95 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <h2 className="min-w-0 flex-1 truncate text-[13px] font-semibold text-white sm:text-[16px]">
            {provider.title}
          </h2>
          <span className="shrink-0 pr-1 text-[10px] font-semibold text-zinc-400 sm:text-xs">
            {games.length}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-x-1.5 gap-y-2 sm:gap-x-2 sm:gap-y-3">
          {games.map((game, index) => (
            <GamingGameCard
              key={game.id}
              game={game}
              providerLabel={provider.title}
              favorite={favorites.has(game.id) || Boolean(game.isFavorite)}
              onToggleFavorite={() => toggleFav(game.id)}
              index={index}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div key={`providers-${categoryId}`} className="m-fade-up">
      <div className="mb-2 flex h-9 items-center justify-between rounded-xl border-0 bg-[var(--bg-surface)] px-2.5 sm:mb-2.5 sm:h-11 sm:px-4">
        <h2 className="truncate text-[13px] font-semibold text-white sm:text-[16px]">{title}</h2>
        <span className="shrink-0 text-[10px] font-semibold text-zinc-400 sm:text-xs">
          {t("categoryProviders.providerCount", { count: providers.length })}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-x-1.5 gap-y-2 sm:gap-x-2 sm:gap-y-3">
        {providers.map((entry) => (
          <button
            key={entry.key}
            type="button"
            onClick={() => onSelectProvider(entry.key)}
            aria-label={entry.title}
            className="group min-w-0 cursor-pointer border-0 bg-transparent p-0 text-center"
          >
            <div className="game-media-thumb relative aspect-[142/188] bg-[var(--bg-surface)] shadow-[0_2px_10px_rgba(0,0,0,0.4)] transition duration-300 group-active:scale-[0.97]">
              {entry.image ? (
                <Image
                  src={entry.image}
                  alt=""
                  fill
                  sizes="(max-width: 767px) 33vw, 220px"
                  className={`transition duration-300 group-hover:scale-[1.04] ${
                    entry.navLogo ? "object-contain p-3" : "object-cover"
                  }`}
                />
              ) : (
                <span className="absolute inset-0 grid place-items-center text-3xl font-black text-white/60">
                  {entry.title.charAt(0).toUpperCase()}
                </span>
              )}
            </div>
            <span className="mt-1 block line-clamp-1 text-[11px] font-semibold leading-[15px] text-[var(--text-primary)] sm:text-[12px]">
              {entry.title}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
