"use client";

import React, { useMemo, useState } from "react";
import { Heart } from "lucide-react";
import { useLocale } from "@/lib/i18n/navigation";
import { useFavorites } from "@/app/hooks/api/favorites";
import Image from "next/image";
import Link from "@/lib/i18n/navigation";
import { GamingListHeader } from "@/components/gaming/GamingListHeader";
import { useT } from "@/lib/i18n/I18nProvider";
import { getGamingCategory, type GamingCategoryId } from "@/lib/gamingCategories";
import { useRequireAuthAction } from "@/app/hooks/useRequireAuthAction";
import { useFeatureProviders } from "@/app/hooks/api/featureProviders";

interface GamingProvidersViewProps {
  categoryId: GamingCategoryId;
}

/**
 * หน้ารวมหมวด — ซ้าย sidebar ตัวกรอง (โลโก้ค่ายเฉพาะสล็อต/ยิงปลา) · ขวาเป็นการ์ดค่ายของทุกหมวด
 * กดการ์ดค่ายเพื่อเข้าไปดูรายชื่อเกมภายในค่าย (สล็อต/ยิงปลา/เกมไพ่/กีฬา) · คาสิโนเข้าหน้าเล่นตรงเหมือน glass
 * รายการค่ายและรูปมาจาก API (useGamingProviders) — ไม่มีรูป = แสดงชื่อค่ายในการ์ด
 */
export function GamingProvidersView({ categoryId }: GamingProvidersViewProps) {
  const t = useT("home");
  const meta = getGamingCategory(categoryId);
  const providerApi = useFeatureProviders(categoryId);
  const en = useLocale() === "en";
  const { requireAuth } = useRequireAuthAction();
  const favorites = useFavorites("providers:" + categoryId);
  const [query, setQuery] = useState("");

  /** ข้อมูลค่ายสล็อตมี key ซ้ำ (featured + grid) — ตัดซ้ำเพื่อไม่ให้การ์ดและโลโก้ซ้ำ */
  const providers = useMemo(() => {
    const seen = new Set<string>();
    return (providerApi.data ?? []).filter((p) => (seen.has(p.key) ? false : (seen.add(p.key), true)));
  }, [providerApi.data]);

  const visibleProviders = useMemo(() => {
    const q = query.toLowerCase().trim();
    return q ? providers.filter((p) => p.title.toLowerCase().includes(q) || p.key.toLowerCase().includes(q)) : providers;
  }, [providers, query]);

  if (!meta) return null;

  const title = t(meta.labelKey);
  const searchPlaceholder = en ? "Search games | providers" : "ค้นหาเกม | ค่าย";

  return (
    <div className="gaming-games-layout mx-auto w-full max-w-[1146px]">

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <GamingListHeader
          title={title}
          countLabel={t("categoryProviders.providerCount", { count: visibleProviders.length })}
          backHref="/"
          backLabel={en ? "Back to home" : "กลับหน้าหลัก"}
          searchValue={query}
          onSearchChange={setQuery}
          searchPlaceholder={searchPlaceholder}
        />

        {providerApi.error ? <button onClick={providerApi.refresh}>{en ? "Retry" : "ลองอีกครั้ง"}</button>
          : !providerApi.data ? <p role="status" className="sr-only">{en ? "Loading…" : "กำลังโหลด…"}</p>
          : !visibleProviders.length && <p role="status">{en ? "No providers found" : "ไม่พบค่ายเกม"}</p>}
        <div className="m-stagger grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 xl:gap-2.5">
          {!providerApi.data && !providerApi.error && Array.from({ length: 16 }, (_, index) => (
            <div key={`loading-${index}`} aria-hidden="true" className="game-media-thumb aspect-square w-full bg-[var(--bg-surface)]" />
          ))}
          {visibleProviders.map((entry) => (
            <div key={entry.key} className="relative min-w-0">
            <Link prefetch={entry.href.startsWith("/play/") ? false : undefined} href={entry.href} onClick={e => { if (entry.href.startsWith("/play/") && !requireAuth()) e.preventDefault(); }} className="group block min-w-0 no-underline">
              <div className="game-media-thumb relative grid aspect-square w-full place-items-center bg-[var(--bg-surface)] transition duration-300 group-hover:-translate-y-1">
                {entry.image ? (
                  <Image
                    src={entry.image}
                    alt={entry.title}
                    fill
                    sizes="(max-width: 640px) 33vw, (max-width: 1280px) 18vw, 150px"
                    className={`transition group-hover:scale-[1.04] ${
                      entry.navLogo ? "object-contain p-4" : "object-cover"
                    }`}
                  />
                ) : (
                  <span className="line-clamp-3 break-words px-2 text-center text-xs font-semibold text-[var(--text-secondary)]">
                    {entry.title}
                  </span>
                )}
              </div>
            </Link>
            <button type="button" aria-pressed={favorites.selected(entry.key)}
              aria-label={favorites.selected(entry.key)
                ? (en ? "Remove " + entry.title + " from favorites" : "นำ " + entry.title + " ออกจากรายการโปรด")
                : (en ? "Add " + entry.title + " to favorites" : "เพิ่ม " + entry.title + " ในรายการโปรด")}
              onClick={() => favorites.toggle(entry.key)}
              className="absolute right-1.5 top-1.5 grid size-8 place-items-center rounded-full bg-[var(--bg-surface)] text-[var(--text-secondary)] aria-pressed:text-[var(--pink-400)]">
              <Heart size={16} fill={favorites.selected(entry.key) ? "currentColor" : "none"}/>
            </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
