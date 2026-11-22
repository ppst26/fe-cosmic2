"use client";

import { useCallback } from "react";
import type { MouseEvent } from "react";
import { useAuth } from "@/app/components/auth/AuthProvider";
import { useOverlayLayer } from "@/app/hooks/useOverlayLayer";

/**
 * มาตรฐาน "กดปุ่มที่ทำ action ต้องล็อกอินก่อน" — ไม่ล็อกอินเปิด login sheet ทันที แล้วไม่รัน action
 *
 * - `runWithAuth(true, fn)` — รัน fn เมื่อล็อกอินแล้ว (needsAuth=false รันเลย)
 * - `guard(fn)` — ห่อ onClick: ไม่ล็อกอิน → preventDefault/stopPropagation + เปิด login (ใช้กับ <Link> / ปุ่มในการ์ดที่คลิกได้ด้วย)
 * - `requireAuth()` — เช็คแบบ imperative ใน handler ที่ async: false = เปิด login แล้ว ให้ return ออกทันที
 *
 * ขณะ session ยังโหลด (isLoading) ไม่ทำอะไร — กันเปิด login ผิดพลาดตอน refresh
 * ด่านที่สอง: proxy.ts (หน้า protected) และ 401 จาก apiFetch (เปิด login ผ่าน GlobalAuthOverlays) — backend ต้องตรวจซ้ำเสมอ
 */
export function useRequireAuthAction() {
  const { isAuthenticated, isLoading } = useAuth();
  const { open: openLogin } = useOverlayLayer("login");

  const requireAuth = useCallback((): boolean => {
    if (isLoading) return false;
    if (!isAuthenticated) {
      openLogin();
      return false;
    }
    return true;
  }, [isAuthenticated, isLoading, openLogin]);

  const runWithAuth = useCallback(
    (needsAuth: boolean, action: () => void) => {
      if (!needsAuth) {
        action();
        return;
      }
      if (requireAuth()) action();
    },
    [requireAuth],
  );

  const guard = useCallback(
    <E extends MouseEvent | undefined = MouseEvent>(action: (event: E) => void) =>
      (event: E) => {
        if (requireAuth()) {
          action(event);
          return;
        }
        event?.preventDefault();
        event?.stopPropagation();
      },
    [requireAuth],
  );

  return { runWithAuth, requireAuth, guard, isAuthenticated, isLoading };
}
