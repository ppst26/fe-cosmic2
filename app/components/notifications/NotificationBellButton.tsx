"use client";

import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { NOTIFICATION_BELL_ICON } from "@/lib/menuIconGold";
import { useT } from "@/lib/i18n/I18nProvider";

interface NotificationBellButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** จำนวนที่ยังไม่อ่าน — 0 = ไม่แสดง badge (ยังไม่มี source จริงใน glass) */
  unreadCount?: number;
  /** วงกลมเล็ก (มือถือ) / สี่เหลี่ยมมน (desktop) */
  size?: "sm" | "md";
}

/**
 * ปุ่มกระดิ่งแจ้งเตือน — Header desktop (popover) / mobile (onClick เปิด sheet)
 */
export const NotificationBellButton = React.forwardRef<
  HTMLButtonElement,
  NotificationBellButtonProps
>(function NotificationBellButton(
  { className, unreadCount = 0, size = "md", type = "button", ...props },
  ref,
) {
  const t = useT("common");
  const small = size === "sm";
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        "relative grid shrink-0 cursor-pointer place-items-center border-0 bg-[var(--bg-surface)] text-icon-accent transition-colors hover:bg-[var(--bg-surface-2)] active:scale-95",
        small ? "h-8 w-8 rounded-full" : "h-11 w-11 rounded-xl",
        className,
      )}
      aria-label={props["aria-label"] ?? t("notifications.title")}
      {...props}
    >
      <span
        className={cn(
          "relative shrink-0",
          small ? "h-[18px] w-[18px]" : "h-[22px] w-[22px]",
        )}
        aria-hidden
      >
        <Image src={NOTIFICATION_BELL_ICON} alt="" fill sizes="24px" className="object-contain" />
      </span>
      {unreadCount > 0 ? (
        <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-black text-white">
          {unreadCount}
        </span>
      ) : null}
    </button>
  );
});
