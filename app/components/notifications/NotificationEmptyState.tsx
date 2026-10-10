import React from "react";
import { Bell } from "lucide-react";

/**
 * ว่าง — ไม่มีแจ้งเตือน (NotificationCenterPanel)
 */
export function NotificationEmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
      <div
        className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1a1a1a] text-[var(--brand-violet-400)]"
        aria-hidden="true"
      >
        <Bell className="h-7 w-7" strokeWidth={1.6} />
      </div>
      <p className="mt-3 text-sm text-[var(--text-tertiary)]">{message}</p>
    </div>
  );
}
