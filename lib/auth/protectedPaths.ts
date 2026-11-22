/** path (ไม่มี prefix ภาษา) ที่ต้อง login — proxy.ts เป็นด่านแรก backend ต้องตรวจซ้ำเสมอ */
export const PROTECTED_PREFIXES = [
  "/transactions",
  "/cashback",
  "/profile/account",
  "/vip",
  "/lottery/slips",
  "/play", // เปิดเกม = ใช้กระเป๋าเงิน — การ์ดเกมที่เป็นลิงก์ตรงจะถูก redirect มาเปิด login
] as const;

/**
 * หน้าหวย: รายการตลาด (/lottery) · ผลรางวัล · กติกา เปิดดูได้โดยไม่ล็อกอิน
 * ส่วนที่เหลือใต้ /lottery/ (เข้าตลาด · ดูรอบ · หน้าเล่น · โพย) ต้องล็อกอิน
 */
const LOTTERY_PUBLIC_PREFIXES = ["/lottery/results", "/lottery/rules"] as const;

const startsWithSegment = (path: string, prefix: string) => path === prefix || path.startsWith(`${prefix}/`);

export function isProtectedPath(path: string): boolean {
  const clean = path.split(/[?#]/)[0] || "/";
  if (PROTECTED_PREFIXES.some((prefix) => startsWithSegment(clean, prefix))) return true;
  if (clean.startsWith("/lottery/")) return !LOTTERY_PUBLIC_PREFIXES.some((p) => startsWithSegment(clean, p));
  return false;
}
