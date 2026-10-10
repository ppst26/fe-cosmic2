import type { Metadata } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import { StatusState } from "@/app/components/ui/StatusState";
import "./globals.css";

const notoSansThai = Noto_Sans_Thai({
  variable: "--font-noto-sans-thai",
  subsets: ["thai", "latin"],
  weight: "variable",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ไม่พบหน้านี้ · Page not found — CMB Neptune",
};

/**
 * 404 ของ URL ที่ไม่ตรง route ใดเลย (เช่น /xx/yy) — root layout อยู่ใต้ [lang] จึงต้องมีไฟล์นี้
 * ไม่ผ่าน layout ของแอป: ต้องมี <html> ฟอนต์ และ CSS เอง · ไม่รู้ภาษา จึงแสดงไทย + อังกฤษ
 */
export default function GlobalNotFound() {
  return (
    <html lang="th" className={`${notoSansThai.variable} h-full antialiased`}>
      <body className="flex min-h-dvh items-center justify-center bg-[#000000] px-4 text-white">
        <StatusState
          icon={<span className="text-lg font-medium tabular-nums">404</span>}
          title="ไม่พบหน้าที่คุณต้องการ · Page not found"
          description="ลิงก์อาจไม่ถูกต้องหรือหน้านี้ถูกย้ายไปแล้ว"
          primaryAction={{ label: "กลับหน้าแรก · Home", href: "/" }}
        />
      </body>
    </html>
  );
}
