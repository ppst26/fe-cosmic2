"use client";

import { usePathname } from "@/lib/i18n/navigation";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { NotificationCenterPanel } from "./NotificationCenterPanel";
import { NotificationBellButton } from "./NotificationBellButton";
import { useT } from "@/lib/i18n/I18nProvider";

/**
 * กล่องแจ้งเตือน desktop — popover ชิดปุ่มกระดิ่งใน Header (ปิดเมื่อคลิกนอก / Esc)
 */
export function NotificationDesktopPopover({ unreadCount = 0 }: { unreadCount?: number }) {
  const feature = usePathname() !== "/";
  const t = useT("common");

  return (
    <Popover>
      <PopoverTrigger asChild>
        <NotificationBellButton unreadCount={unreadCount} />
      </PopoverTrigger>
      <PopoverContent
        align="end"
        aria-label={t("notifications.title")}
        className="notification-popover max-h-[var(--radix-popover-content-available-height)] w-[min(364px,90vw)] overflow-y-auto overscroll-contain"
      >
        {feature && <h2 className="px-2 pt-2 text-lg font-bold">{t("notifications.title")}</h2>}
        <NotificationCenterPanel />
      </PopoverContent>
    </Popover>
  );
}
