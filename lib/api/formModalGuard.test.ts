import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

/**
 * มาตรฐาน: modal/sheet (Radix Dialog.Content) ที่มีช่องกรอก (<input> <textarea> <select>) ต้องปิดได้จากปุ่มปิดเท่านั้น
 * → Radix: ใส่ {...CLOSE_BUTTON_ONLY} (app/components/ui/responsiveSheetDialog.ts) หรือกำหนด onPointerDownOutside เอง
 * → OverlayPanel: ส่ง closeOnlyByButton · backdrop ที่เขียนเองต้องไม่มี onClick ปิด
 * กันกดพื้นที่ว่าง / Esc แล้วข้อมูลที่กรอกไว้หาย — ดู docs/api/shared-backend-layer.md §9
 */
/** ไฟล์ที่ <input> อยู่นอก modal (modal ในไฟล์ไม่มีช่องกรอก) — ใส่เหตุผลทุกรายการ */
const EXEMPT: Record<string, string> = {
  "ReferralPageContent.tsx": "input readOnly คือช่องลิงก์ชวนเพื่อนบนหน้า · modal วิธีสร้างเครือข่ายไม่มีช่องกรอก",
};

function files(): string[] {
  const out: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) walk(p);
      else if (name.endsWith(".tsx")) out.push(p);
    }
  };
  for (const root of ["app/components", "components", "src/components"]) {
    if (existsSync(join(process.cwd(), root))) walk(join(process.cwd(), root));
  }
  return out;
}

test("dialogs that contain form fields are closable only by their close button", () => {
  const offenders = files().filter((file) => {
    if (EXEMPT[file.replaceAll("\\", "/").split("/").pop()!]) return false;
    const src = readFileSync(file, "utf8");
    if (!/<(input|textarea|select)\b/.test(src)) return false;
    // backdrop ที่เขียนเอง: <div className="…scrim/bg-black/80…" onClick=…> ปิด modal ที่มีช่องกรอก
    if (/(scrim|bg-black\/\d+)[^<>]{0,160}onClick=/.test(src)) return true;
    if (src.includes("Dialog.Content")) {
      return !src.includes("CLOSE_BUTTON_ONLY") && !src.includes("onPointerDownOutside");
    }
    if (src.includes("<OverlayPanel")) return !src.includes("closeOnlyByButton");
    return false;
  });
  assert.deepEqual(
    offenders.map((f) => f.replace(process.cwd(), "").replaceAll("\\", "/")),
    [],
    "modal ที่มีช่องกรอกต้องใส่ {...CLOSE_BUTTON_ONLY} บน Dialog.Content",
  );
});
