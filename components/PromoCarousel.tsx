"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export interface PromoItem {
  id: string;
  title: string;
  subtitle?: string;
  href: string;
  bannerSrc?: string;
  bannerAlt?: string;
}

interface PromoCarouselProps {
  items: PromoItem[];
}

/**
 * PromoCarousel — รูปโปรโมชันแบบ carousel (black-purple style)
 * Responsive: มือถือ 85% width, Desktop 78%
 */
export function PromoCarousel({ items }: PromoCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const getSlideStride = () => {
    const container = scrollContainerRef.current;
    if (!container) return 0;
    const first = container.children[0] as HTMLElement | undefined;
    const second = container.children[1] as HTMLElement | undefined;
    if (!first) return 0;
    if (second) return second.offsetLeft - first.offsetLeft;
    return first.offsetWidth;
  };

  const handleDotClick = (index: number) => {
    setActiveIndex(index);
    if (scrollContainerRef.current) {
      const stride = getSlideStride();
      if (stride <= 0) return;
      scrollContainerRef.current.scrollTo({
        left: index * stride,
        behavior: "smooth",
      });
    }
  };

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const stride = getSlideStride();
      if (stride <= 0) return;
      const container = scrollContainerRef.current;
      const maxScroll = container.scrollWidth - container.clientWidth;
      const atEnd = maxScroll > 0 && container.scrollLeft >= maxScroll - 2;
      const newIndex = atEnd ? items.length - 1 : Math.round(container.scrollLeft / stride);
      if (newIndex !== activeIndex && newIndex >= 0 && newIndex < items.length) {
        setActiveIndex(newIndex);
      }
    }
  };

  if (!items || items.length === 0) return null;

  return (
    <section
      className="relative my-2 w-full min-w-0 overflow-hidden sm:my-4"
      aria-label="แบนเนอร์โปรโมชันและสิทธิพิเศษ"
    >
      <div className="relative min-w-0">
        {/* Carousel track */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex gap-2 overflow-x-auto overscroll-x-contain scroll-smooth snap-x snap-mandatory py-0 sm:gap-3"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            WebkitOverflowScrolling: "touch",
          }}
          tabIndex={0}
          aria-label="รายการโปรโมชัน"
        >
          {items.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              aria-label={[item.title, item.subtitle].filter(Boolean).join(" — ")}
              className="group relative aspect-[2.35/1] w-[85%] max-w-[420px] shrink-0 snap-start overflow-hidden rounded-[18px] transition-all duration-150 hover:brightness-110 sm:w-[78%] sm:rounded-[20px]"
              style={
                !item.bannerSrc
                  ? {
                      background:
                        "linear-gradient(135deg, rgb(33 33 33 / 0.95) 0%, rgb(16 17 40 / 0.98) 100%)",
                    }
                  : undefined
              }
            >
              {item.bannerSrc ? (
                <Image
                  src={item.bannerSrc}
                  alt={item.bannerAlt || item.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 85vw, 420px"
                  priority={activeIndex === 0}
                />
              ) : (
                <div className="flex h-full items-center justify-center p-6">
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-white sm:text-2xl">{item.title}</h3>
                    {item.subtitle && (
                      <p className="mt-2 text-sm text-gray-300 sm:text-base">{item.subtitle}</p>
                    )}
                  </div>
                </div>
              )}
            </Link>
          ))}
        </div>

        {/* Dots indicator */}
        {items.length > 1 && (
          <div
            className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full px-2.5 py-1.5"
            style={{
              backgroundColor: "rgba(0,0,0, 0.45)",
              backdropFilter: "blur(8px)",
            }}
            role="tablist"
            aria-label="ตัวบ่งชี้สไลด์"
          >
            {items.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleDotClick(index)}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  index === activeIndex
                    ? "w-6 bg-white"
                    : "w-1.5 bg-white/40 hover:bg-white/60"
                }`}
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`สไลด์ ${index + 1} จาก ${items.length}`}
              />
            ))}
          </div>
        )}
      </div>

      <style jsx>{`
        div::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
