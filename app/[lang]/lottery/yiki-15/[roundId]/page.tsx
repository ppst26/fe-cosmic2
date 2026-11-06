import { LotteryYikiPlayPage } from "@/app/components/lottery/LotteryYikiPlayPage";

/**
 * รอบสร้างตามเวลา — ไม่ prerender ตอน build แต่ render ครั้งแรกแล้วแคชเป็นหน้า static
 * (เดิมเป็น dynamic → <Link> ไม่ prefetch กดรอบแล้วต้องรอ server render ทุกครั้ง)
 */
export function generateStaticParams() {
  return [];
}

/** Step 3 — แทงหวย yiki-15 */
export default function Play() {
  return <LotteryYikiPlayPage marketSlug="yiki-15" />;
}
