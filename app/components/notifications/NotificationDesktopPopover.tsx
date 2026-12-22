"use client";

import { usePathname } from "@/lib/i18n/navigation";

import React, { useEffect, useRef, useState } from "react";
import { Presence } from "@/components/Presence";
import { NotificationCenterPanel } from "./NotificationCenterPanel";
import { NotificationBellButton } from "./NotificationBellButton";
import { useT } from "@/lib/i18n/I18nProvider";

/**
 * กล่องแจ้งเตือน desktop — popover ชิดปุ่มกระดิ่งใน Header (ปิดเมื่อคลิกนอก / Esc)
 */
export function NotificationDesktopPopover({ unreadCount = 0 }: { unreadCount?: number }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const feature = usePathname() !== "/";
  const t = useT("common");

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <NotificationBellButton
        unreadCount={unreadCount}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      />
      <Presence show={open}>
        <div
          role="dialog"
          aria-label={t("notifications.title")}
          className={feature ? "notification-popover theme-dropdown m-dropdown absolute right-0 z-50 mt-2.5 min-h-[324px] w-[min(364px,90vw)] rounded-2xl p-3" : "notification-popover theme-dropdown m-dropdown absolute left-0 z-50 mt-2.5 w-[min(22rem,90vw)] rounded-2xl p-3"}
        >
          {feature && <h2 className="px-2 pt-2 text-lg font-bold">{t("notifications.title")}</h2>}
          <NotificationCenterPanel />
        </div>
      </Presence>
    </div>
  );
}
