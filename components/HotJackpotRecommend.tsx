"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "@/lib/i18n/navigation";
import { Play } from "lucide-react";
import { useT } from "@/lib/i18n/I18nProvider";
import { useCarouselAutoplay } from "@/app/hooks/useCarouselAutoplay";
import "@/app/styles/hot-jackpot.css";
import type { HotJackpotRecommendItem, HotJackpotPoolGame } from "@/app/data/hotJackpotRecommendData";
import type { HotJackpotsData } from "@/lib/api/lobby";
import { buildGamePlayHref } from "@/lib/gamePlayPaths";

const amountFormatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const HOT_JACKPOT_AUTOPLAY_MS = 4500;
const HOT_JACKPOT_CARD_GAP_PX = 12;

/** ตัวเลขแจ็คพอตขยับช้า ๆ ต่อการ์ด */
function useFluctuatingJackpot(base: number, id: string): number {
  const [value, setValue] = useState(base);
  useEffect(() => {
    setValue(base);
    const seed = id.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const timer = window.setInterval(() => {
      const bump = (seed % 47) + 8 + Math.floor(Math.random() * 40);
      setValue((prev) => prev + bump);
    }, 2800 + (seed % 1200));
    return () => window.clearInterval(timer);
  }, [base, id]);
  return value;
}

function JackpotCard({ item, className = "" }: { item: HotJackpotRecommendItem; className?: string }) {
  const t = useT("home");
  const jackpot = useFluctuatingJackpot(item.jackpotBase, item.id);

  return (
    <Link
      href={item.href}
      data-hot-jackpot-card
      className={`hot-jackpot-card group flex h-[5.75rem] w-[min(100%,17.5rem)] shrink-0 snap-start items-stretch gap-0 rounded-none border border-[var(--t-ga,var(--primary-start))] bg-[radial-gradient(ellipse_90%_80%_at_50%_100%,color-mix(in_srgb,var(--t-ga,var(--primary-start))_38%,transparent),transparent_75%)] bg-[color:var(--bg-surface)] p-0 transition hover:border-[var(--t-gb,var(--primary-end))] hover:brightness-105 no-underline sm:h-24 sm:w-72 ${className}`}
    >
      <div className="hot-jackpot-card__cover relative h-full w-[5.75rem] shrink-0 bg-[var(--bg-nav)] sm:w-24">
        <Image src={item.coverSrc} alt="" fill sizes="96px" className="object-cover object-center" />
      </div>
      <div className="hot-jackpot-card__body flex min-h-0 min-w-0 flex-1 flex-col justify-center gap-0.5 px-2 py-2 sm:gap-1 sm:px-3 sm:py-2.5">
        <h4 className="truncate text-xs font-bold leading-tight text-[color-mix(in_srgb,var(--t-active,color-mix(in_srgb,var(--primary-start)_45%,#fff))_72%,#fff)] sm:text-sm">
          {item.gameTitle}
        </h4>
        <p className="truncate text-[10px] font-mono leading-tight text-[var(--text-muted)]">{item.playerMasked}</p>
        <p className="text-[10px] font-medium leading-tight text-[var(--text-secondary)]">{t("hotJackpot.amountLabel")}</p>
        <p className="text-sm font-extrabold leading-none tabular-nums tracking-tight text-[color-mix(in_srgb,var(--t-active,color-mix(in_srgb,var(--primary-start)_45%,#fff))_72%,#fff)] sm:text-base">
          {amountFormatter.format(jackpot)}
        </p>
      </div>
      <span
        className="my-auto mr-2 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,var(--t-ga,var(--primary-start)),var(--t-gb,var(--primary-end)))] text-[#ffffff] shadow-[0_2px_8px_rgba(0,0,0,0.35)] transition group-hover:scale-105 sm:mr-2.5 sm:h-10 sm:w-10"
        aria-hidden="true"
      >
        <Play className="h-4 w-4 fill-current pl-0.5" />
      </span>
    </Link>
  );
}

const randomMask = () => `*****${Math.floor(100 + Math.random() * 9900)}*****`;
const randomBetween = (min: number, max: number) => min + Math.random() * (max - min);

function poolToItem(game: HotJackpotPoolGame): HotJackpotRecommendItem {
  return {
    id: `hot-jackpot-random-${game.id}`,
    gameTitle: game.title,
    provider: game.provider,
    href: buildGamePlayHref({ id: game.id, title: game.title, provider: game.provider }),
    coverSrc: game.coverSrc,
    playerMasked: randomMask(),
    jackpotBase: Math.round(randomBetween(game.jackpotMin, game.jackpotMax) * 100) / 100,
  };
}

/**
 * การ์ดสุ่มเกมแตกดี — เริ่มจากเกมแรกในพูล (กัน hydration mismatch) แล้วสุ่มเกมใหม่ทุก ~8 วินาที
 */
function RandomJackpotCard({ fixedItems, pool }: { fixedItems: HotJackpotRecommendItem[]; pool: HotJackpotPoolGame[] }) {
  const [item, setItem] = useState<HotJackpotRecommendItem | null>(() => {
    const first = pool[0];
    if (!first) return null;
    return { ...poolToItem(first), playerMasked: "*****2468*****", jackpotBase: first.jackpotMin };
  });

  useEffect(() => {
    const fixedTitles = new Set(fixedItems.map((i) => i.gameTitle));
    const timer = window.setInterval(() => {
      setItem((prev) => {
        const candidates = pool.filter((g) => g.title !== prev?.gameTitle && !fixedTitles.has(g.title));
        const next = candidates[Math.floor(Math.random() * candidates.length)];
        return next ? poolToItem(next) : prev;
      });
    }, 8000);
    return () => window.clearInterval(timer);
  }, [fixedItems, pool]);

  if (!item) return null;

  return <JackpotCard key={item.id} item={item} className="animate-fade-in" />;
}

/** แถบแนะนำเกมแตกดี — carousel เลื่อนอัตโนมัติ */
export function HotJackpotRecommend({ data, className = "" }: { data: HotJackpotsData; className?: string }) {
  const t = useT("home");
  const trackRef = useRef<HTMLDivElement>(null);

  const advanceCarousel = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.querySelector<HTMLElement>("[data-hot-jackpot-card]");
    if (!first) return;

    const step = first.offsetWidth + HOT_JACKPOT_CARD_GAP_PX;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;

    if (el.scrollLeft >= maxScroll - 6) {
      el.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }
    el.scrollBy({ left: step, behavior: "smooth" });
  }, []);

  useCarouselAutoplay(true, advanceCarousel, {
    intervalMs: HOT_JACKPOT_AUTOPLAY_MS,
    rootRef: trackRef,
  });

  return (
    <section className={`w-full ${className}`} aria-labelledby="hot-jackpot-recommend-title">
      <div className="mb-3 flex items-center gap-2">
        <div className="relative h-7 w-7 shrink-0">
          <Image src="/assets/gems/diamond.avif" alt="" fill className="object-contain" />
        </div>
        <h2 id="hot-jackpot-recommend-title" className="text-base font-extrabold tracking-wide text-white sm:text-lg">
          {t("hotJackpot.title")}
        </h2>
      </div>
      <div
        className="h-px w-full bg-gradient-to-r from-transparent via-[var(--t-ga,var(--primary-start))] to-transparent"
        aria-hidden="true"
      />
      <div
        ref={trackRef}
        className="hot-jackpot-track -mx-1 mt-3 flex gap-3 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory"
      >
        {data.items.map((item) => (
          <JackpotCard key={item.id} item={item} />
        ))}
        <RandomJackpotCard fixedItems={data.items} pool={data.pool} />
      </div>
    </section>
  );
}
