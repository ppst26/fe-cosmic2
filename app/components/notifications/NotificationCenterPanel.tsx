"use client";

import { usePathname } from "@/lib/i18n/navigation";

import React, { useState } from "react";
import {
  NOTIFICATION_EMPTY_MESSAGE_KEY,
  NOTIFICATION_TABS,
} from "@/app/data/notificationsMockData";
import { useT } from "@/lib/i18n/I18nProvider";
import { NotificationEmptyState } from "./NotificationEmptyState";
import { cn } from "@/lib/utils";
import type { NotificationTabId } from "@/app/types/notifications";
import { useNotificationFeed } from "@/app/hooks/api/account";

/**
 * เนื้อหากล่องแจ้งเตือน — แท็บ 3 ช่อง + empty state (desktop popover · mobile sheet)
 */
export function NotificationCenterPanel() {
  const [activeTab, setActiveTab] = useState<NotificationTabId>("all");
  const feed = useNotificationFeed();
  const visibleItems = (feed.data?.items ?? []).filter((item) => activeTab === "all" || item.kind === activeTab);
  const feature = usePathname() !== "/";
  const t = useT("common");

  if (feature && feed.data && feed.data.items.length === 0) return (
    <div className="grid min-h-60 place-items-center"><NotificationEmptyState message={t(NOTIFICATION_EMPTY_MESSAGE_KEY)} /></div>
  );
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
        {visibleItems.length === 0 ? (
          <NotificationEmptyState message={t(NOTIFICATION_EMPTY_MESSAGE_KEY)} />
        ) : (
          <ul className="m-0 mt-3 flex list-none flex-col gap-2 p-0">
            {visibleItems.map((item) => (
              <li
                key={item.id}
                className="rounded-xl dialog-surface px-3.5 py-3 text-left"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-[var(--text-primary)]">{item.title}</p>
                  {item.read ? null : (
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--accent-primary)]" aria-hidden="true" />
                  )}
                </div>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{item.body}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
