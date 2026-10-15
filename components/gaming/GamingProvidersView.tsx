"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import Link from "@/lib/i18n/navigation";
import { GamingFilterSidebar } from "@/components/gaming/GamingFilterSidebar";
import { useT } from "@/lib/i18n/I18nProvider";
import { getGamingCategory, type GamingCategoryId } from "@/lib/gamingCategories";
import { useGamingProviders } from "@/app/hooks/api/games";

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
  const providerApi = useGamingProviders(categoryId);

  /** ข้อมูลค่ายสล็อตมี key ซ้ำ (featured + grid) — ตัดซ้ำเพื่อไม่ให้การ์ดและโลโก้ซ้ำ */
  const providers = useMemo(() => {
    const seen = new Set<string>();
    return (providerApi.data ?? []).filter((p) => (seen.has(p.key) ? false : (seen.add(p.key), true)));
  }, [providerApi.data]);

  if (!meta) return null;

  const title = t(meta.labelKey);

  return (
    <div className="gaming-games-layout">
      <GamingFilterSidebar meta={meta} providers={providers} resultCount={providers.length} resultUnit="ค่าย" />

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <h2 className="text-base font-medium text-[var(--text-primary)] sm:text-xl">
          {title} <span className="text-[var(--text-muted)]">({providers.length.toLocaleString("en-US")} ค่าย)</span>
        </h2>

        <div className="m-stagger grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-4 xl:grid-cols-6">
          {providers.map((entry) => (
            <Link key={entry.key} href={entry.href} className="group block min-w-0 no-underline">
              <div className="game-media-thumb relative grid aspect-[142/188] w-full place-items-center bg-[var(--bg-surface)] transition duration-300 group-hover:-translate-y-1">
                {entry.image ? (
                  <Image
                    src={entry.image}
                    alt={entry.title}
                    fill
                    sizes="(max-width: 767px) 33vw, 220px"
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
          ))}
        </div>
      </div>
    </div>
  );
}
