"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "@/lib/i18n/navigation";
import { ChevronLeft, ChevronRight, Zap, Users, Flame } from "lucide-react";
import "@/app/styles/most-online.css";
import { useT } from "@/lib/i18n/I18nProvider";
import { useFluctuatingOnlineCount } from "@/app/hooks/useFluctuatingOnlineCount";
import type { MostOnlineLobbyItem } from "@/app/types/lobby";
import { useCarouselAutoplay } from "@/app/hooks/useCarouselAutoplay";
import { useLocale } from "@/lib/i18n/navigation";

interface MostOnlineSectionProps {
  /** รายการจาก lobby API (fetchHomeMostOnline) */
  items: MostOnlineLobbyItem[];
  className?: string;
}

/** ตัวเลขออนไลน์ขยับช้า ๆ ต่อการ์ด — ใช้ hook เดียวกับ glass */
function MostOnlineCount({ item }: { item: MostOnlineLobbyItem }) {
  const count = useFluctuatingOnlineCount({ id: item.id, onlineCount: item.onlineCount });
  return <span>{count.toLocaleString("en-US")}</span>;
}

export function MostOnlineSection({ items, className = "" }: MostOnlineSectionProps) {
  const t = useT("home");
  const en = useLocale() === "en";
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  function move(direction: 1 | -1) {
    const row = track.current;
    if (!row || row.children.length < 2) return;
    const end = row.scrollWidth - row.clientWidth;
    if (end <= 1) return;
    const step = row.children[1].getBoundingClientRect().left - row.children[0].getBoundingClientRect().left;
    if (step <= 0) return;
    const x = row.scrollLeft;
    const next = direction === 1
      ? x >= end - 1 ? 0 : (Math.floor((x + 1) / step) + 1) * step
      : x <= 1 ? end : (Math.ceil((x - 1) / step) - 1) * step;
    row.scrollTo({ left: next });
  }

  const { pauseFor } = useCarouselAutoplay(items.length > 1, () => {
    if (!root.current?.matches(":focus-within, :active")) move(1);
  }, { intervalMs: 4500, rootRef: root });

  if (items.length === 0) return null;

  return (
    <section ref={root} aria-label={t("mostOnline.title")} className={`panel min-w-0 w-full ${className}`}>
      <div className="heading flex items-center gap-2">
        <Zap className="shrink-0 text-[var(--accent-primary)]" size={18} fill="currentColor" />
        <h2 className="min-w-0 flex-1 font-bold text-[var(--text-primary)]">{t("mostOnline.title")}</h2>
        <span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-[var(--semantic-success)]">
          <span className="size-1.5 rounded-full bg-current motion-safe:animate-pulse" />
          {en ? "Live" : "สด"}
        </span>
        {items.length > 1 && <div className={items.length <= 7 ? "flex shrink-0 gap-1 lg:hidden" : "flex shrink-0 gap-1"}>
          {([-1, 1] as const).map(direction => (
            <button key={direction} type="button"
              aria-label={direction === -1 ? en ? "Previous" : "ก่อนหน้า" : en ? "Next" : "ถัดไป"}
              className="tile grid size-8 place-items-center"
              onClick={() => { pauseFor(8000); move(direction); }}>
              {direction === -1 ? <ChevronLeft size={17}/> : <ChevronRight size={17}/>}
            </button>
          ))}
        </div>}
      </div>
      <div ref={track} className="most-online-track" onPointerDown={() => pauseFor(8000)}
        onTouchMove={() => pauseFor(8000)} onWheel={() => pauseFor(8000)}>
        {items.map((item) => {
          return (
          <Link
            key={item.id}
            href={item.href}
            aria-label={`${item.brandName} — ${item.tagline}`}
            className="most-online-card depth-card game-media-thumb group relative flex w-full min-w-0 flex-col overflow-hidden border-0 bg-[var(--bg-surface)] cursor-pointer transition-all duration-300 transform hover:-translate-y-1 hover:bg-[var(--bg-surface-2)] shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)] hover:shadow-[0_14px_30px_-4px_rgba(0,0,0,0.65)] select-none no-underline"
          >
            {/* Thumbnail — clip ในกรอบนี้เท่านั้น ไม่ล้ำลงแถบออนไลน์ */}
            <div className="most-online-card__media relative aspect-[3/4] w-full shrink-0 bg-[var(--bg-nav)]">
              <Image
                src={item.coverSrc}
                alt=""
                fill
                sizes="(max-width: 639px) 44vw, (max-width: 1023px) 30vw, 12vw"
                className="object-cover object-center"
              />
              {item.showHot ? (
                <div
                  className="absolute top-1.5 right-1.5 z-10 flex shrink-0 items-center gap-0.5 rounded-full bg-[#ef4444] px-1.5 py-0.5 text-[9px] font-black tracking-wider text-[#ffffff] sm:top-2 sm:right-2 sm:gap-1 sm:px-2.5 sm:py-1 sm:text-[11px]"
                >
                  <Flame className="h-2.5 w-2.5 sm:h-3 sm:w-3" aria-hidden="true" />
                  <span>HOT</span>
                </div>
              ) : null}
            </div>

            {/* แถบออนไลน์ — อยู่ใต้รูปเท่านั้น */}
            <div className="most-online-card__meta">
              <span className="flex items-center gap-1">
                <span className="size-1.5 rounded-full bg-[var(--semantic-success)]" />
                <span className="most-online-status">{en ? "Online" : "ออนไลน์"}</span>
              </span>
              <div className="flex items-center gap-1 rounded-full bg-[var(--bg-surface-2)] px-1.5 py-1 font-bold tabular-nums text-[var(--accent-primary)]">
                <Users size={12} />
                <MostOnlineCount item={item} />
              </div>
            </div>
          </Link>
        );
        })}
      </div>
    </section>
  );
}
