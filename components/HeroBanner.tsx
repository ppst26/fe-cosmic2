"use client";

import { HomeDesktopPeekCarousel } from "@/app/components/home/HomeDesktopPeekCarousel";
import { WelcomeBanner } from "@/app/components/home/WelcomeBanner";
import type { PromoItem, WelcomeBannerSlide } from "@/app/types/lobby";

interface HeroSectionProps {
  /** แบนเนอร์จาก lobby API (HomeBannersData.peek / promoCarousel) — desktop (peek carousel) */
  items: PromoItem[];
  /** สไลด์มือถือ (HomeBannersData.welcomeSlides) — ไม่ส่ง = ใช้รูปมือถือจาก items */
  welcomeItems?: WelcomeBannerSlide[];
}

/**
 * Hero แบนเนอร์หน้าแรก — แสดงผลเหมือน glass:
 * มือถือ/แท็บเล็ต (< lg) = WelcomeBanner · desktop (lg+) = HomeDesktopPeekCarousel (กลาง + peek ข้าง · ลูกศร · dots)
 */
export function HeroSection({ items, welcomeItems }: HeroSectionProps) {
  const mobileSlides: WelcomeBannerSlide[] =
    welcomeItems && welcomeItems.length > 0
      ? welcomeItems
      : items
          .filter((item) => item.bannerSrcMobile || item.bannerSrc)
          .map((item) => ({
            id: item.id,
            title: item.title,
            subtitle: item.subtitle ?? "",
            bannerSrc: item.bannerSrcMobile ?? item.bannerSrc!,
          }));

  if (mobileSlides.length === 0 && items.length === 0) return null;

  return (
    <section className="w-full bg-[var(--bg-app)]">
      <div className="px-2 pb-1 lg:hidden">
        <WelcomeBanner items={mobileSlides} />
      </div>
      <div className="hidden w-full shrink-0 lg:mb-2 lg:block">
        <HomeDesktopPeekCarousel items={items} placement="shellBand" />
      </div>
    </section>
  );
}

// Export HeroBanner alias for backwards compatibility
export const HeroBanner = HeroSection;
