"use client";

import React from "react";
import Link from "@/lib/i18n/navigation";
import type { LinkProps } from "next/link";
import { parseHubFromHref } from "./hubModalRegistry";
import { useDesktopHubModal } from "./DesktopHubModalProvider";
import { getIsDesktopViewport } from "./useIsDesktop";
import type { OpenHubOptions } from "./hubModalRegistry";

type HubNavLinkProps = Omit<LinkProps, "href"> & {
  href: string;
  className?: string;
  children: React.ReactNode;
  title?: string;
  style?: React.CSSProperties;
  /** ตัวเลือกเปิด hub บน desktop (override parse จาก query) */
  openOptions?: OpenHubOptions;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

/** Promotions and activities open in a dialog at every breakpoint. */
export function HubNavLink({
  href,
  className,
  children,
  title,
  openOptions,
  onClick,
  ...linkProps
}: HubNavLinkProps) {
  const { openHub } = useDesktopHubModal();

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const parsed = parseHubFromHref(href);
    if (!getIsDesktopViewport() && parsed.id !== "promotions" && parsed.id !== "activities") return;
    if (!parsed.id) return;

    event.preventDefault();
    openHub(parsed.id, openOptions ?? parsed.options);
  };

  return (
    <Link href={href} className={className} title={title} onClick={handleClick} {...linkProps}>
      {children}
    </Link>
  );
}
