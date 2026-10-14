"use client";

import React from "react";
import Link from "@/lib/i18n/navigation";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
  customAction?: React.ReactNode;
}

export function Breadcrumb({ items, className = "", customAction }: BreadcrumbProps) {
  return (
    <div
      className={`md:hidden w-full flex items-center gap-3 py-2 sm:py-2.5 text-xs sm:text-[13px] ${customAction ? "justify-between" : ""} ${className}`}
    >
      <nav aria-label="Breadcrumb" className="flex min-w-0 items-center space-x-1.5 font-bold sm:space-x-2">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <React.Fragment key={index}>
              {index > 0 && (
                <span className="font-normal text-zinc-500 select-none">/</span>
              )}

              {isLast ? (
                <span aria-current="page" className="truncate font-semibold text-white">
                  {item.label}
                </span>
              ) : item.href ? (
                <Link
                  href={item.href}
                  className="truncate text-zinc-400 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="truncate text-zinc-400">{item.label}</span>
              )}
            </React.Fragment>
          );
        })}
      </nav>

      {customAction ? <div className="flex shrink-0 items-center gap-2">{customAction}</div> : null}
    </div>
  );
}
