"use client";

import { useEffect, useState } from "react";

export type PresenceState = "open" | "closed";

/**
 * คงให้ element ยัง mount อยู่ช่วงสั้นๆ หลังสั่งปิด เพื่อเล่น exit animation
 * ใช้คู่กับ `data-presence` + กฎใน app/styles/motion.css
 *
 *   const { render, state } = usePresence(isOpen);
 *   if (!render) return null;
 *   <div data-presence={state}>…</div>
 */
export function usePresence(open: boolean, exitMs = 220) {
  const [mounted, setMounted] = useState(open);

  useEffect(() => {
    if (open) {
      setMounted(true);
      return;
    }
    const id = window.setTimeout(() => setMounted(false), exitMs);
    return () => window.clearTimeout(id);
  }, [open, exitMs]);

  return {
    render: open || mounted,
    state: (open ? "open" : "closed") as PresenceState,
  };
}
