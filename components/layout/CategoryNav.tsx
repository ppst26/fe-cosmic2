"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import Link from "@/lib/i18n/navigation";
import { usePathname } from "@/lib/i18n/navigation";
import "@/app/styles/category-nav.css";
import { useT } from "@/lib/i18n/I18nProvider";
import { CATEGORIES_DATA } from "@/app/data/lobbyMockData";
import { resolveLobbyCategoryFromPath } from "@/app/lib/lobbyCategoryFromPath";
import type { CategoryId } from "@/app/types/lobby";

interface NavEntry {
  id: string;
  name: string;
  icon: string;
  href: string;
}

/** ไอคอนของ black-purple ต่อ id หมวด (หมวดและลิงก์มาจาก CATEGORIES_DATA ของ glass) */
const CATEGORY_ICON: Record<CategoryId, string> = {
  home: "/menu-icon/home.avif",
  slots: "/menu-icon/slot.avif",
  casino: "/menu-icon/casino.avif",
  sports: "/menu-icon/sport.avif",
  lottery: "/menu-icon/lotto.avif",
  fishing: "/menu-icon/fish.avif",
  cards: "/menu-icon/card.avif",
};

interface CategoryNavProps {
  /** คงไว้เพื่อความเข้ากันได้กับผู้เรียกเดิม — หมวด active อ่านจาก pathname */
  activeCat?: string;
  onSelectCat?: (id: string) => void;
}

function CategoryNavItem({
  cat,
  isActive,
  variant,
}: {
  cat: NavEntry;
  isActive: boolean;
  variant: "desktop" | "mobile";
}) {
  const itemClass =
    variant === "desktop"
      ? `category-nav-desktop__item ${isActive ? "is-active" : ""}`
      : `category-nav-mobile__item ${isActive ? "is-active" : ""}`;

  const inner = (
    <>
      <span className="category-nav-desktop__glow" aria-hidden="true" />
      <span className="category-nav-desktop__indicator" aria-hidden="true" />
      <span className="category-nav-desktop__icon">
        <Image
          src={cat.icon}
          alt=""
          fill
          sizes="32px"
          className={`object-contain transition-opacity ${isActive ? "opacity-100" : "opacity-80"}`}
        />
      </span>
      <span className="category-nav-desktop__label">{cat.name}</span>
    </>
  );

  return (
    <Link href={cat.href} className={itemClass} aria-current={isActive ? "page" : undefined}>
      {inner}
    </Link>
  );
}

export const CategoryNav: React.FC<CategoryNavProps> = () => {
  const t = useT("home");
  const pathname = usePathname();
  const routeActive = useMemo(
    () => resolveLobbyCategoryFromPath(pathname, CATEGORIES_DATA),
    [pathname],
  );
  const items = useMemo<NavEntry[]>(
    () =>
      CATEGORIES_DATA.map((c) => ({
        id: c.id,
        name: t(c.labelKey),
        icon: CATEGORY_ICON[c.id],
        href: c.href,
      })),
    [t],
  );

  return (
    <nav className="category-nav-desktop hidden md:block" aria-label={t("categoryNav.ariaLabel")}>
      <div className="mx-auto max-w-[1440px] px-1 lg:px-4">
        <div className="category-nav-desktop__track">
          {items.map((cat) => (
            <CategoryNavItem
              key={cat.id}
              cat={cat}
              variant="desktop"
              isActive={routeActive === cat.id}
            />
          ))}
        </div>
      </div>
    </nav>
  );
};
