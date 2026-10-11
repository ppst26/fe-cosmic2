"use client";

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
  const t = useT("common");
  return (
    <OverlayPanel
      open={isOpen}
      onClose={onClose}
      title={t("notifications.title")}
      closeAriaLabel={t("notifications.close")}
      zClassName="z-[100]"
    >
      <NotificationCenterPanel />
    </OverlayPanel>
  );
}
