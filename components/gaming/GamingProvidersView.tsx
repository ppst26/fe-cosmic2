"use client";

import React from "react";
import Image from "next/image";
import Link from "@/lib/i18n/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { useT } from "@/lib/i18n/I18nProvider";
import { getGamingCategory, type GamingCategoryId } from "@/lib/gamingCategories";
import { listProvidersForCategory } from "@/lib/gamingProviders";

interface GamingProvidersViewProps {
  categoryId: GamingCategoryId;
}

/** รายการค่ายของหมวด — ข้อมูลชุดเดียวกับ glass (LobbyCategoryProviders) */
export function GamingProvidersView({ categoryId }: GamingProvidersViewProps) {
  const t = useT("home");
  const meta = getGamingCategory(categoryId);
  if (!meta) return null;

  const providers = listProvidersForCategory(meta);
  const title = t(meta.labelKey);

  return (
    <div className="gaming-lobby-panel p-3 sm:p-4">
      <Breadcrumb
        items={[
          { label: t("categories.home"), href: "/" },
          { label: title },
        ]}
        shareTitle={title}
      />

      <header className="mt-3 mb-4 flex flex-wrap items-end justify-between gap-2 border-b border-white/[0.06] pb-3">
        <h1 className="text-xl font-black text-white sm:text-2xl">{title}</h1>
        <p className="text-sm font-bold text-purple-300">
          {t("categoryProviders.providerCount", { count: providers.length })}
        </p>
      </header>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {providers.map((entry) => (
          <Link
            key={entry.key}
            href={entry.href}
            className="game-media-thumb group relative flex aspect-[142/188] bg-[#121a24] shadow-[0_4px_16px_rgba(0,0,0,0.4)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(249,201,60,0.25)] min-h-0"
          >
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
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-3 pt-10">
              <p className="truncate text-sm font-bold text-white">{entry.title}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
