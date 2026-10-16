"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

import { useT } from "@/lib/i18n/I18nProvider";
import type { PromoItem } from "@/app/types/lobby";

interface HeroSectionProps {
  /** แบนเนอร์จาก lobby API (HomeBannersData.peek / promoCarousel) */
  items: PromoItem[];
}

export function HeroSection({ items }: HeroSectionProps) {
  const t = useT("home");
  const slides = items
    .filter((item) => item.bannerSrc || item.bannerSrcMobile)
    .map((item) => ({
      desktopSrc: item.bannerSrc ?? item.bannerSrcMobile!,
      mobileSrc: item.bannerSrcMobile ?? item.bannerSrc!,
      alt: item.title,
      href: item.href,
    }));
  const [active, setActive] = useState(0);

  const goTo = (index: number) => {
    if (slides.length === 0) return;
    const next = (index + slides.length) % slides.length;
    setActive(next);
  };

  const slideCount = slides.length;
  useEffect(() => {
    if (slideCount <= 1) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slideCount);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [slideCount]);

  if (slideCount === 0) return null;

  return (
    <section className="w-full overflow-hidden bg-[var(--bg-app)]">
      {/* Mobile carousel */}
      <div className="px-2 pb-1 md:hidden">
        <div className="game-media-thumb relative aspect-[5/2] w-full border-0 bg-[var(--bg-surface)] shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)]">
          {slides.map((slide, index) => (
            <div
              key={`${slide.mobileSrc}-mobile-${index}`}
              className={[
                "absolute inset-0 transition-all duration-500 ease-out",
                index === active
                  ? "translate-x-0 opacity-100"
                  : index < active
                    ? "-translate-x-full opacity-0"
                    : "translate-x-full opacity-0",
              ].join(" ")}
            >
              <Image
                src={slide.mobileSrc}
                alt={slide.alt}
                fill
                priority={index === 0}
                className="object-cover"
                sizes="100vw"
              />
            </div>
          ))}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/15 via-transparent to-black/5" />

          <div className="absolute bottom-1.5 left-1/2 z-10 flex -translate-x-1/2 gap-1">
            {slides.map((_, index) => (
              <button
                key={index}
                aria-label={t("carousel.goToSlide", { index: index + 1 })}
                onClick={() => goTo(index)}
                className={[
                  "h-1 rounded-full transition-all cursor-pointer border-0",
                  index === active
                    ? "w-4 bg-purple-400"
                    : "w-1 bg-white/35",
                ].join(" ")}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Desktop full-width carousel */}
      <div className="relative hidden w-full md:block">
        <div className="relative h-[clamp(320px,29vw,560px)] w-full overflow-hidden bg-[var(--bg-app)]">
          {slides.map((slide, index) => (
            <div
              key={`${slide.desktopSrc}-desktop-${index}`}
              className={[
                "absolute inset-0 transition-all duration-700 ease-out",
                index === active
                  ? "translate-x-0 opacity-100"
                  : index < active
                    ? "-translate-x-full opacity-0"
                    : "translate-x-full opacity-0",
              ].join(" ")}
            >
              <Image
                src={slide.desktopSrc}
                alt={slide.alt}
                fill
                priority={index === 0}
                className="object-cover"
                sizes="100vw"
              />
            </div>
          ))}

          {/* dark overlays for readability and visual depth */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-[18%] bg-gradient-to-r from-black/35 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-[18%] bg-gradient-to-l from-black/25 to-transparent" />

          {/* Prev / next */}
          <button
            type="button"
            aria-label={t("carousel.prev")}
            onClick={() => goTo(active - 1)}
            className="absolute left-5 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border-0 bg-[var(--bg-surface)] text-zinc-400 hover:bg-[var(--bg-surface-2)] hover:text-zinc-200 cursor-pointer transition-all"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            type="button"
            aria-label={t("carousel.next")}
            onClick={() => goTo(active + 1)}
            className="absolute right-5 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border-0 bg-[var(--bg-surface)] text-zinc-400 hover:bg-[var(--bg-surface-2)] hover:text-zinc-200 cursor-pointer transition-all"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* pagination */}
          <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                aria-label={t("carousel.goToSlide", { index: index + 1 })}
                onClick={() => goTo(index)}
                className={[
                  "h-2 rounded-full transition-all duration-300 cursor-pointer border-0",
                  index === active
                    ? "w-8 bg-purple-400"
                    : "w-2 bg-white/35 hover:bg-white/55",
                ].join(" ")}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Export HeroBanner alias for backwards compatibility
export const HeroBanner = HeroSection;
