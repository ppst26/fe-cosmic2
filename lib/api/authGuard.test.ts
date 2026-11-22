import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { ENDPOINTS } from "./endpoints";

/**
 * มาตรฐาน: component ที่ "เรียก action ของผู้ใช้" (POST/PATCH/… ที่ auth:true ใน ENDPOINTS) ต้องตรวจล็อกอินก่อน
 * ด้วย useRequireAuthAction (requireAuth / runWithAuth / guard) — ไม่ล็อกอินให้เปิด login sheet ทันที
 *
 * ไฟล์ที่ได้รับยกเว้น = ผู้ครอบมีด่านล็อกอินอยู่แล้ว (provider เปิด sheet ได้เมื่อล็อกอินเท่านั้น · หน้าถูก proxy กันไว้)
 * เพิ่มรายการยกเว้นต้องมีเหตุผลกำกับ — ดู docs/api/shared-backend-layer.md §2
 */
const ACTION_CLIENTS = Object.values(ENDPOINTS)
  .filter((e) => e.method !== "GET" && e.auth && !e.path.startsWith("/api/auth/"))
  .map((e) => e.client);

const EXEMPT: Record<string, string> = {
  "DepositBottomSheet.tsx": "DepositProvider เปิด sheet ได้เฉพาะเมื่อล็อกอิน (sheetOpen = isOpen && isAuthenticated)",
  "WithdrawBottomSheet.tsx": "WithdrawProvider เปิด sheet ได้เฉพาะเมื่อล็อกอิน (sheetOpen = isOpen && isAuthenticated)",
  "CouponRedeemBottomSheet.tsx": "CouponRedeemProvider เปิด login ก่อนเปิด sheet",
  "DepositSheet.tsx": "DepositContext (lotto · cas) เปิดได้เฉพาะเมื่อล็อกอิน — modalOpen = requested && isAuthenticated",
  "WithdrawSheet.tsx": "DepositContext (lotto · cas) เปิดได้เฉพาะเมื่อล็อกอิน",
  "WalletModal.tsx": "DepositContext (black-purple) เปิดได้เฉพาะเมื่อล็อกอิน",
  "CouponModal.tsx": "CouponUIContext (black-purple · lotto · cas) เปิด login ก่อนเปิด modal",
  "CashbackPageContent.tsx": "/cashback อยู่ใน PROTECTED_PREFIXES (proxy.ts) + page redirect",
};

function listComponentFiles(): string[] {
  const out: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) walk(p);
      else if (/\.tsx$/.test(name)) out.push(p);
    }
  };
  for (const root of ["app/components", "components", "src/components"]) {
    if (existsSync(join(process.cwd(), root))) walk(join(process.cwd(), root));
  }
  return out;
}

test("components that call user actions use useRequireAuthAction", () => {
  const offenders: string[] = [];
  for (const file of listComponentFiles()) {
    const base = file.split(/[\\/]/).pop()!;
    if (EXEMPT[base]) continue;
    const src = readFileSync(file, "utf8");
    const called = ACTION_CLIENTS.filter((c) => new RegExp(`\\b${c}\\s*\\(`).test(src));
    if (called.length && !src.includes("useRequireAuthAction")) {
      offenders.push(`${file.replace(process.cwd(), "").replace(/\\/g, "/")} → ${called.join(", ")}`);
    }
  }
  assert.deepEqual(
    offenders,
    [],
    `component เรียก action โดยไม่ตรวจล็อกอิน — ใช้ useRequireAuthAction().requireAuth() ก่อนเรียก (ไม่ล็อกอิน = เปิด login):\n${offenders.join("\n")}`,
  );
});
