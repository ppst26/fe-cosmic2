"use client";

import React from "react";
import { Bell } from "lucide-react";
import { cn } from "@/lib/utils";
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
        "relative grid shrink-0 cursor-pointer place-items-center border-0 bg-[#161616] text-icon-accent transition-colors hover:bg-[#1e1e1e] active:scale-95",
        small ? "h-8 w-8 rounded-full" : "h-11 w-11 rounded-xl",
        className,
      )}
      aria-label={props["aria-label"] ?? t("notifications.title")}
      {...props}
    >
      <Bell
        className={cn(small ? "h-4 w-4 fill-[var(--brand-violet-400)]" : "h-5 w-5")}
        aria-hidden
      />
      {unreadCount > 0 ? (
        <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-black text-white">
          {unreadCount}
        </span>
      ) : null}
    </button>
  );
});
