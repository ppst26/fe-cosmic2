"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "@/lib/i18n/navigation";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { useT } from "@/lib/i18n/I18nProvider";
import type { LobbyTournamentSectionItem } from "@/app/types/lobby";

interface TournamentsSectionProps {
  items: LobbyTournamentSectionItem[];
  title?: string;
}

export function TournamentsSection({ items, title: titleProp }: TournamentsSectionProps) {
  const t = useT("home");
  const title = titleProp ?? t("events.title");
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const getSlideStride = useCallback(() => {
    const track = trackRef.current;
    if (!track?.firstElementChild) return 0;
    const first = track.firstElementChild as HTMLElement;
    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || "8");
    return first.offsetWidth + gap;
  }, []);

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track || items.length === 0) return;

    const stride = getSlideStride();
    const maxScroll = track.scrollWidth - track.clientWidth;
    setCanPrev(track.scrollLeft > 1);
    setCanNext(track.scrollLeft < maxScroll - 1);

    if (stride > 0) {
      const index = Math.round(track.scrollLeft / stride);
      setActiveIndex(Math.min(Math.max(index, 0), items.length - 1));
    }
  }, [getSlideStride, items.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    updateScrollState();
    track.addEventListener("scroll", updateScrollState, { passive: true });
    const observer = new ResizeObserver(updateScrollState);
    observer.observe(track);
    return () => {
      track.removeEventListener("scroll", updateScrollState);
      observer.disconnect();
    };
  }, [updateScrollState]);

  const scrollToIndex = useCallback(
    (index: number) => {
      const track = trackRef.current;
      const stride = getSlideStride();
      if (!track || stride <= 0) return;
      const clamped = Math.min(Math.max(index, 0), items.length - 1);
      track.scrollTo({ left: clamped * stride, behavior: "smooth" });
      setActiveIndex(clamped);
    },
    [getSlideStride, items.length],
  );

  const scrollByStep = (direction: 1 | -1) => {
    scrollToIndex(activeIndex + direction);
  };

  if (items.length === 0) return null;

  return (
    <section className="mt-10 w-full min-w-0 sm:mt-12" aria-labelledby="lobby-tournaments-title">
      <div className="mb-3 flex items-center justify-between gap-2 sm:mb-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/15">
            <CalendarDays className="h-5 w-5 text-purple-300" />
          </div>
          <h2 id="lobby-tournaments-title" className="text-lg font-bold text-white sm:text-xl">
            {title}
          </h2>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={!canPrev}
            onClick={() => scrollByStep(-1)}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white disabled:opacity-30"
            aria-label={t("carousel.prev")}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            disabled={!canNext}
            onClick={() => scrollByStep(1)}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white disabled:opacity-30"
            aria-label={t("carousel.next")}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="carousel-tournaments-feature flex gap-2 overflow-x-auto scroll-smooth pb-1 sm:gap-3"
        style={{ scrollbarWidth: "none" }}
      >
        {items.map((item) => {
          const cardClass =
            "game-media-thumb tournament-feature-card relative block w-[72%] max-w-[280px] shrink-0 snap-start aspect-[4/5] sm:w-[45%] lg:w-[28%] lg:aspect-[3/4]";
          const image = (
            <Image
              src={item.imageSrc}
              alt=""
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 72vw"
              className="object-cover object-center"
            />
          );

          if (item.href) {
            return (
              <Link
                key={item.id}
                href={item.href}
                className={cardClass}
                aria-label={`${item.brandLabel}: ${item.description}`}
              >
                {image}
              </Link>
            );
          }

          return (
            <article key={item.id} className={cardClass} aria-label={item.brandLabel}>
              {image}
            </article>
          );
        })}
      </div>

      <div className="mt-3 flex items-center justify-center gap-1.5" role="tablist" aria-label={t("events.slidesAriaLabel", { title })}>
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={idx === activeIndex}
            aria-label={t("events.goTo", { name: item.brandLabel })}
            onClick={() => scrollToIndex(idx)}
            className={`h-2 w-2 rounded-full transition-all ${
              idx === activeIndex ? "bg-white" : "bg-white/25 hover:bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
