"use client";

import React from "react";
import Image from "next/image";
import Link from "@/lib/i18n/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ProviderCard } from "@/components/ProviderCard";
import { PROVIDERS } from "@/data/providers";
import { getGamingCategory, type GamingCategoryId } from "@/lib/gamingCategories";
import { listProvidersForCategory } from "@/lib/gamingProviders";
import type { ProviderItem } from "@/components/ProviderCard";

interface GamingProvidersViewProps {
  categoryId: GamingCategoryId;
}

export function GamingProvidersView({ categoryId }: GamingProvidersViewProps) {
  const meta = getGamingCategory(categoryId);
  if (!meta) return null;

  const providers = listProvidersForCategory(meta);
  const isSlot = categoryId === "slot";

  return (
    <div className="gaming-lobby-panel p-3 sm:p-4">
      <Breadcrumb
        items={[
          { label: "หน้าหลัก", href: "/" },
          { label: meta.breadcrumb },
        ]}
        shareTitle={meta.title}
      />

      <header className="mt-3 mb-4 flex flex-wrap items-end justify-between gap-2 border-b border-white/[0.06] pb-3">
        <div>
          <h1 className="text-xl font-black text-white sm:text-2xl">{meta.title}</h1>
          <p className="mt-0.5 text-xs text-zinc-400 sm:text-sm">{meta.subtitle}</p>
        </div>
        <p className="text-sm font-bold text-purple-300">
          {providers.length} ผู้ให้บริการ
        </p>
      </header>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {providers.map((entry) => {
          const href = `${meta.basePath}/${entry.key}`;

          if (isSlot) {
            const provider = PROVIDERS.find((p) => p.id === entry.key) as ProviderItem | undefined;
            if (!provider) return null;
            return (
              <Link key={entry.key} href={href} className="block min-w-0">
                <ProviderCard provider={provider} />
              </Link>
            );
          }

          return (
            <Link
              key={entry.key}
              href={href}
              className="game-media-thumb group relative flex aspect-[142/188] bg-[#161616] shadow-[0_4px_16px_rgba(0,0,0,0.4)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(249,201,60,0.25)] min-h-0"
            >
              {entry.image ? (
                <Image
                  src={entry.image}
                  alt={entry.title}
                  fill
                  sizes="(max-width: 767px) 50vw, 220px"
                  className="object-cover transition group-hover:scale-[1.04]"
                />
              ) : null}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-3 pt-10">
                <p className="truncate text-sm font-bold text-white">{entry.title}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
