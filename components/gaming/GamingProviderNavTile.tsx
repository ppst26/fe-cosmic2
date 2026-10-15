"use client";

import React from "react";
import Image from "next/image";
import Link from "@/lib/i18n/navigation";
import type { GamingProviderEntry } from "@/lib/gamingProviders";

interface GamingProviderNavTileProps {
  provider: GamingProviderEntry;
  href: string;
  active: boolean;
  /** class เพิ่ม (เช่นเปลี่ยนสัดส่วนช่องใน sidebar ตัวกรอง) */
  className?: string;
}

export function GamingProviderNavTile({ provider, href, active, className = "" }: GamingProviderNavTileProps) {
  const label = provider.shortName ?? provider.title;

  return (
    <Link
      href={href}
      className={`gaming-provider-nav-tile relative flex items-center justify-center overflow-hidden p-1.5 ${
        active ? "gaming-provider-nav-tile--active control-outline" : ""
      } ${className}`}
      title={provider.title}
      aria-current={active ? "page" : undefined}
    >
      {provider.image ? (
        <Image
          src={provider.image}
          alt=""
          fill
          sizes="72px"
          className={
            provider.navLogo
              ? "object-contain object-center p-1"
              : "object-cover object-center"
          }
        />
      ) : (
        <span className="line-clamp-2 break-words text-center text-[8.5px] font-bold leading-tight text-zinc-300">{label}</span>
      )}
    </Link>
  );
}
