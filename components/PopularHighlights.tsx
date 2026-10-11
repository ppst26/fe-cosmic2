"use client";

import React from "react";
import Link from "@/lib/i18n/navigation";
import Image from "next/image";
import { Sparkles, ChevronRight } from "lucide-react";

import { useT } from "@/lib/i18n/I18nProvider";
import type { HighlightItem } from "@/app/types/lobby";

interface PopularHighlightsProps {
  items: HighlightItem[];
  viewAllHref?: string;
}

/**
 * PopularHighlights — ส่วนแสดงรายการ "ยอดนิยม"
 * การ์ดคู่ grid 2 คอลัมน์ (black-purple style)
 */
export function PopularHighlights({ items, viewAllHref }: PopularHighlightsProps) {
  const t = useT("home");
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <section className="mt-6 w-full sm:mt-8" aria-label={t("popular.title")}>
      {/* Section Header */}
      <div className="mb-3 flex items-center justify-between sm:mb-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-yellow-500/20 to-orange-500/20">
            <Sparkles className="h-5 w-5 text-yellow-500" />
          </div>
          <h2 className="text-lg font-bold text-white sm:text-xl">{t("popular.title")}</h2>
        </div>
        {viewAllHref && (
          <Link
            href={viewAllHref}
            className="flex items-center gap-1 text-sm font-medium text-purple-400 hover:text-purple-300"
          >
            <span>ดูทั้งหมด</span>
            <ChevronRight className="h-4 w-4" />
          </Link>
        )}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {items.map((item) => {
          // Image card
          if (item.imageSrc) {
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-label={item.title}
                className="game-media-thumb group relative aspect-[2.35/1] min-h-[56px] transition-all duration-150 hover:brightness-110 active:scale-[0.98]"
                style={{
                  background: "linear-gradient(135deg, #18212c 0%, #18212c 100%)",
                }}
              >
                <Image
                  src={item.imageSrc}
                  alt={item.title}
                  fill
                  sizes="(min-width: 768px) 240px, 46vw"
                  className="object-cover"
                />
              </Link>
            );
          }

          // Special card (Swipe Bet, Dexy Race, etc.)
          return (
            <Link
              key={item.id}
              href={item.href}
              className="group flex min-h-[56px] items-center justify-between overflow-hidden rounded-[18px] px-4 py-3 transition-all duration-150"
              style={{
                background:
                  "linear-gradient(135deg, rgb(24 24 24) 0%, rgb(28 28 28) 100%)",
              }}
            >
              <div className="flex flex-col">
                <span className="text-lg font-bold text-white sm:text-xl">
                  {item.title}
                </span>
              </div>
              <ChevronRight className="h-5 w-5 text-white/60 transition-colors group-hover:text-white" />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
