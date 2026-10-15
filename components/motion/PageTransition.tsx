"use client";

import React from "react";
import { usePathname } from "@/lib/i18n/navigation";

/**
 * เล่น entrance (fade-up) ของเนื้อหากลางหน้าทุกครั้งที่ route เปลี่ยน — key ตาม pathname
 * ใช้ภายใน shell ที่คงอยู่ข้ามหน้า (LobbyShell) เพื่อให้ header/nav ไม่ remount แต่เนื้อหาเปลี่ยนอย่างนุ่มนวล
 * animate ที่ wrapper เอง (fade-up) · ไม่ค้าง transform หลังจบ จึงไม่กระทบ fixed/sticky ของลูก
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="m-page-enter">
      {children}
    </div>
  );
}
