"use client";

import React, { useState } from "react";
import {
  NOTIFICATION_EMPTY_MESSAGE_KEY,
  NOTIFICATION_TABS,
} from "@/app/data/notificationsMockData";
import { useT } from "@/lib/i18n/I18nProvider";
import { NotificationEmptyState } from "./NotificationEmptyState";
import { cn } from "@/lib/utils";
import type { NotificationTabId } from "@/app/types/notifications";

/**
 * เนื้อหากล่องแจ้งเตือน — แท็บ 3 ช่อง + empty state (desktop popover · mobile sheet)
 */
export function NotificationCenterPanel() {
  const [activeTab, setActiveTab] = useState<NotificationTabId>("all");
  const t = useT("common");

  return (
    <div className="notification-center-panel flex min-h-0 flex-col">
      <div
        className="notification-center-tabs grid grid-cols-3 gap-1 rounded-full p-1"
        role="tablist"
        aria-label={t("notifications.tabsLabel")}
      >
        {NOTIFICATION_TABS.map((tab) => {
          const selected = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              className={cn(
                "notification-center-tab min-h-9 cursor-pointer rounded-full border-0 px-1 py-2 text-xs font-bold transition-colors sm:text-[13px]",
                selected
                  ? "is-selected bg-[linear-gradient(135deg,var(--t-ga,var(--primary-start)),var(--t-gb,var(--primary-end)))] text-[#ffffff]"
                  : "bg-transparent text-[var(--text-secondary)]",
              )}
              onClick={() => setActiveTab(tab.id)}
            >
              {t(tab.labelKey)}
            </button>
          );
        })}
      </div>

      <div className="min-h-0 flex-1" role="tabpanel" aria-live="polite">
        <NotificationEmptyState message={t(NOTIFICATION_EMPTY_MESSAGE_KEY)} />
      </div>
    </div>
  );
}
