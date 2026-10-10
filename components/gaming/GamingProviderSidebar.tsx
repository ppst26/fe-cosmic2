"use client";

import React from "react";
import Link from "@/lib/i18n/navigation";
import { useT } from "@/lib/i18n/I18nProvider";
import { GamingProviderNavTile } from "@/components/gaming/GamingProviderNavTile";
import type { GamingCategoryMeta } from "@/lib/gamingCategories";
import type { GamingProviderEntry } from "@/lib/gamingProviders";

interface GamingProviderSidebarProps {
  meta: GamingCategoryMeta;
  providers: GamingProviderEntry[];
  activeKey: string;
}

/**
 * แถบค่ายซ้าย — มือถือเป็น strip แนวตั้ง (ไม่ใช่กริด 5 คอลัมน์ด้านบน)
 */
export function GamingProviderSidebar({ meta, providers, activeKey }: GamingProviderSidebarProps) {
  const t = useT("home");
  const title = t(meta.labelKey);
  return (
    <aside
      className="gaming-lobby-panel sticky top-[7.5rem] z-20 flex w-[4.25rem] shrink-0 flex-col self-start p-1.5 sm:top-[8rem] sm:w-[4.75rem] sm:p-2 lg:w-[11.5rem] lg:p-3 xl:w-[12.5rem] max-h-[calc(100dvh-9rem)]"
    >
      <div className="mb-2 hidden items-baseline justify-between gap-2 lg:flex">
        <Link href={meta.basePath} className="text-sm font-bold text-white hover:text-[var(--accent-primary)]">
          {title}
        </Link>
        <span className="text-[11px] text-zinc-500">
          {t("categoryProviders.providerCount", { count: providers.length })}
        </span>
      </div>

      <p className="mb-1.5 text-center text-[9px] font-bold leading-tight text-zinc-500 lg:hidden">
        {title}
      </p>

      <div
        className="gaming-provider-sidebar gaming-provider-sidebar--strip min-h-0 flex-1 overflow-y-auto overflow-x-hidden pr-0.5 [scrollbar-width:thin]"
      >
        {providers.map((p) => (
          <GamingProviderNavTile
            key={p.key}
            provider={p}
            href={p.href}
            active={p.key === activeKey}
          />
        ))}
      </div>
    </aside>
  );
}
