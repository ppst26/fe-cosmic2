import type { Metadata, Viewport } from "next";
import { Noto_Sans_Thai, Geist, Geist_Mono } from "next/font/google";
import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import "@/app/globals.css";
import { AppProviders } from "@/components/AppProviders";
import { LOCALES, hasLocale } from "@/lib/i18n/config";
import { localeFontClass } from "@/lib/i18n/fonts";
import { MessagesBoundary } from "@/lib/i18n/MessagesBoundary";
import { NAMESPACES } from "@/lib/i18n/messages";

/** variable weight — ลด @font-face หลายไฟล์ (แก้ Turbopack build บน Vercel) */
const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: "variable",
  variable: "--font-noto-sans-thai",
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return LOCALES.map((code) => ({ lang: code }));
}

export const metadata: Metadata = {
  title: "XGAMBET | คาสิโนออนไลน์ สล็อต เว็บตรง CTMX Legend Pro",
  description: "XGAMBET CTMX Legend Pro Theme Black-Purple Edition",
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
};

/**
 * RootLayout ต่อภาษา — กำหนด lang, ฟอนต์ตามภาษา และ dictionary ของ shell
 * (structure เหมือน glass app/[lang]/layout.tsx · ฟอนต์/สี/พื้นหลังเป็นของ black-purple)
 */
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await lang();
  if (!hasLocale(locale)) notFound();

  return (
    <html
      lang={locale}
      className={`${notoSansThai.variable} ${geistSans.variable} ${geistMono.variable} ${localeFontClass(locale)} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#000000] text-white">
        <MessagesBoundary namespaces={NAMESPACES}>
          <AppProviders>{children}</AppProviders>
        </MessagesBoundary>
      </body>
    </html>
  );
}
