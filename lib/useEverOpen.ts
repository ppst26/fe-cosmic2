"use client";

import { useState } from "react";

/**
 * true ตั้งแต่ครั้งแรกที่ open เป็น true และคงไว้ตลอด
 * ใช้คู่ next/dynamic กับโมดัล: ไม่โหลด chunk จนกว่าจะเปิดครั้งแรก · หลังจากนั้น mount ค้างไว้เพื่อให้ exit animation เล่นจบ
 */
export function useEverOpen(open: boolean): boolean {
  const [ever, setEver] = useState(open);
  if (open && !ever) setEver(true);
  return ever || open;
}
