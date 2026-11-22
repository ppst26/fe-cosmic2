"use client";

import { createContext, useContext } from "react";

/**
 * ด่านตรวจตอน "กดลิงก์/เปลี่ยนหน้า" — ให้ Link และ router.push (lib/i18n/navigation.tsx) ถามก่อนไปหน้าที่ต้องล็อกอิน
 * AuthProvider เป็นผู้ให้ค่า: path ที่ต้อง login + ยังไม่ล็อกอิน → จำปลายทาง · เปิด login sheet · คืน false (ไม่เปลี่ยนหน้า)
 * ล็อกอินสำเร็จแล้ว AuthProvider พาไปปลายทางที่จำไว้ต่อให้เอง
 *
 * ค่า default = อนุญาตทุกอย่าง (เช่น component ที่อยู่นอก AuthProvider)
 */
export type CanNavigate = (path: string, href: string) => boolean;

const allowAll: CanNavigate = () => true;

export const NavigationGuardContext = createContext<CanNavigate>(allowAll);

export function useNavigationGuard(): CanNavigate {
  return useContext(NavigationGuardContext);
}
