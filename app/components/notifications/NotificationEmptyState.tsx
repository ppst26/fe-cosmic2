import React from "react";
import { Bell } from "lucide-react";

/**
 * ว่าง — ไม่มีแจ้งเตือน (NotificationCenterPanel)
 */
export function NotificationEmptyState({ message }: { message: string }) {
  return (
    <div className="notification-empty-state flex flex-col items-center justify-center px-4 py-10 text-center">
      <div
        className="flex h-16 w-16 items-center justify-center rounded-2xl text-[#ffffff] bg-[linear-gradient(135deg,var(--t-ga,var(--primary-start)),var(--t-gb,var(--primary-end)))]"
        aria-hidden="true"
      >
        <Bell className="h-7 w-7" strokeWidth={1.6} />
      </div>
      <p className="notification-empty-state__message mt-3 text-sm">{message}</p>
    </div>
  );
}
