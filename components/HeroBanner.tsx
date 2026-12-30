"use client";

import { useRouter } from "@/lib/i18n/navigation";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import welcomeBonus from "@/public/cm2/welcome-bonus.webp";
import gemsRewards from "@/public/cm2/gems-rewards.webp";
import { useDesktopHubModal } from "@/app/components/hub/DesktopHubModalProvider";
import { buildLoopedTrack, useInfiniteSnapCarousel } from "@/app/hooks/useInfiniteSnapCarousel";

const slides = [
  { src: welcomeBonus, alt: "โบนัสสมาชิกใหม่ รับเพิ่ม 150%", id: "promotions" },
  { src: gemsRewards, alt: "ร้านค้าเพชร ใช้เพชรแลกรางวัล", id: "gems-store" },
] as const;
const track = buildLoopedTrack(slides);

export function HeroSection() {
  const router = useRouter();
  const { openHub } = useDesktopHubModal();
  const { rootRef, scrollContainerRef, logicalIndex, step, scrollToLogicalIndex, pauseFor } =
    useInfiniteSnapCarousel(slides.length);
  const current = slides[logicalIndex];

  function move(direction: -1 | 1) {
    pauseFor(12_000);
    step(direction);
  }

  return (
    <section
      ref={rootRef}
      aria-label="แบนเนอร์แนะนำ"
      className="relative w-full min-w-0"
      onKeyDown={event => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        move(event.key === "ArrowRight" ? 1 : -1);
      }}
    >
      <button
        type="button"
        className="banner-link block w-full overflow-hidden rounded-[var(--radius-panel)]"
        aria-label={current.alt}
        onClick={() => current.id === "promotions" ? router.push("/promotions") : openHub(current.id)}
      >
        <span ref={scrollContainerRef} className="banner-track no-scrollbar" aria-hidden="true">
          {track.map(({ item, key, isClone }) => (
            <Image
              key={key}
              src={item.src}
              alt=""
              draggable={false}
              fetchPriority={!isClone && item === slides[0] ? "high" : "auto"}
              loading={!isClone && item === slides[0] ? "eager" : "lazy"}
              sizes="(min-width: 1280px) calc(100vw - 660px), (min-width: 1024px) calc(100vw - 350px), calc(100vw - 24px)"
            />
          ))}
        </span>
      </button>
      <div className="absolute bottom-1.5 right-1.5 flex gap-1 sm:bottom-3 sm:right-3 sm:gap-2">
        <button type="button" className="banner-arrow" aria-label="ภาพก่อนหน้า" onClick={() => move(-1)}>
          <ChevronLeft aria-hidden="true" />
        </button>
        <button type="button" className="banner-arrow" aria-label="ภาพถัดไป" onClick={() => move(1)}>
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
      <div className="banner-dots">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`แสดงภาพที่ ${i + 1}`}
            aria-pressed={i === logicalIndex}
            onClick={() => {
              pauseFor(12_000);
              scrollToLogicalIndex(i);
            }}
          />
        ))}
      </div>
    </section>
  );
}
