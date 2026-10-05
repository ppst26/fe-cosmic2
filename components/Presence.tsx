"use client";

import type { ReactNode } from "react";
import { usePresence } from "@/lib/usePresence";

/**
 * ห่อ element ที่แสดง/ซ่อนด้วย boolean (dropdown, popover, toast) ให้มี exit animation
 * ลูกใส่ class m-dropdown / m-pop / m-fade ฯลฯ — wrapper เป็น display: contents
 */
export function Presence({
  show,
  children,
  exitMs = 160,
}: {
  show: boolean;
  children: ReactNode;
  exitMs?: number;
}) {
  const { render, state } = usePresence(show, exitMs);
  if (!render) return null;
  return (
    <div data-presence={state} style={{ display: "contents" }}>
      {children}
    </div>
  );
}
