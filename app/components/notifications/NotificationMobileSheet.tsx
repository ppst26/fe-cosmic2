"use client";

import { usePathname } from "@/lib/i18n/navigation";

import React from "react";
import { OverlayPanel } from "@/app/components/hub/OverlayPanel";
import { NotificationCenterPanel } from "./NotificationCenterPanel";
import { useT } from "@/lib/i18n/I18nProvider";

interface NotificationMobileSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Sheet แจ้งเตือนมือถือ — เปิดจากไอคอนกระดิ่งใน Header
 */
export function NotificationMobileSheet({ isOpen, onClose }: NotificationMobileSheetProps) {
  const feature = usePathname() !== "/";
  const t = useT("common");
  return (
    <OverlayPanel
      open={isOpen}
      onClose={onClose}
      title={t("notifications.title")}
      closeAriaLabel={t("notifications.close")}
      zClassName="z-[100]"
      panelClassName={(feature ? "h-[min(62dvh,524px)] " : "") + "notification-mobile-sheet [&_h2]:text-[var(--text-primary)] [&_button[aria-label]]:text-[var(--icon-default)] [&_button[aria-label]]:hover:text-[var(--text-primary)]"}
      slideUp
    >
      <NotificationCenterPanel />
    </OverlayPanel>
  );
}
