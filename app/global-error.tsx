"use client";

import { useEffect } from "react";
import "./styles/global-error.css";

/**
 * Error boundary สุดท้าย — root layout พัง (เช่น provider throw) แทนที่ทั้งเอกสาร
 * ไม่ import globals.css (มีแค่ใน layout) เพื่อไม่ให้ Turbopack โหลด chunk CSS ซ้ำตอน HMR
 */
export default function GlobalError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    // TODO(monitoring): ส่งไป error reporting service เมื่อเลือกเครื่องมือแล้ว
    console.error(error);
  }, [error]);

  return (
    <html lang="th" className="h-full antialiased">
      <body>
        <title>เกิดข้อผิดพลาด — CMB Neptune</title>
        <section className="global-error-card" role="alert">
          <h1>ระบบขัดข้องชั่วคราว</h1>
          <p>ขออภัย เว็บไซต์โหลดไม่สำเร็จ ลองใหม่อีกครั้งในอีกสักครู่</p>
          <button type="button" onClick={() => retry()}>ลองใหม่</button>
          {error.digest ? <p className="global-error-code">รหัสอ้างอิง: {error.digest}</p> : null}
        </section>
      </body>
    </html>
  );
}
