"use client";

import React from "react";
import Image from "next/image";
import Link from "@/lib/i18n/navigation";
import { useT } from "@/lib/i18n/I18nProvider";
import type { HomeProviderLogoItem } from "@/app/types/providers";

interface ProviderLogoMarqueeProps {
  items: HomeProviderLogoItem[];
}

export function ProviderLogoMarquee({ items }: ProviderLogoMarqueeProps) {
  const t = useT("home");
  if (items.length === 0) return null;

  const renderGroup = (groupKey: string, ariaHidden?: boolean) => (
    <div
      className="provider-logo-marquee__group flex shrink-0 items-center gap-5 pr-5"
      aria-hidden={ariaHidden || undefined}
    >
      {items.map((item) => (
        <Link
          key={`${groupKey}-${item.id}`}
          href={item.href}
          prefetch={false}
          className="provider-logo-marquee__link flex h-14 w-[clamp(6.5rem,13vw,9.5rem)] shrink-0 items-center justify-center px-4 py-2.5"
          aria-label={t("providers.logoAriaLabel", { name: item.name })}
          tabIndex={ariaHidden ? -1 : undefined}
        >
          <Image
            src={item.logoSrc}
            alt=""
            width={152}
            height={40}
            className="provider-logo-marquee__img h-full w-auto max-w-full object-contain"
            sizes="(max-width: 800px) 72px, (max-width: 1170px) calc(13vw - 32px), 120px"
          />
        </Link>
      ))}
    </div>
  );

  return (
    <div className="provider-logo-marquee relative w-full overflow-hidden py-2" aria-label={t("providers.marqueeAriaLabel")}>
      <div className="provider-logo-marquee__track flex">
        {renderGroup("a")}
        {renderGroup("b", true)}
      </div>
    </div>
  );
}
