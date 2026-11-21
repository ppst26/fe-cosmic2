import type { Metadata, Viewport } from "next";
import { Noto_Sans_Thai, Geist, Geist_Mono } from "next/font/google";
import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import "@/app/globals.css";
import { AppProviders } from "@/components/AppProviders";
import { FeatureChromeShell } from "@/components/layout/FeatureChromeShell";
import { LOCALES, hasLocale } from "@/lib/i18n/config";
import { localeFontClass } from "@/lib/i18n/fonts";
import { MessagesBoundary } from "@/lib/i18n/MessagesBoundary";
import { PwaInstallBanner } from "@/app/components/pwa/PwaInstallBanner";
import { NAMESPACES } from "@/lib/i18n/messages";
import { getT } from "@/lib/i18n/server";
import { loadSiteBrand } from "@/lib/api/siteBrand";
import { DEFAULT_THEME, LIGHT_THEME_KEYS, THEME_KEYS, THEME_STORAGE_KEY } from "@/lib/themes";

/** ตั้ง data-theme ก่อน paint ครั้งแรก (ดู guides/preventing-flash-before-hydration) */
const THEME_INIT_SCRIPT = `try{var k=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});var d=document.documentElement;if(!(k&&${JSON.stringify(THEME_KEYS)}.indexOf(k)>-1))k=${JSON.stringify(DEFAULT_THEME)};d.dataset.theme=k;d.dataset.mode=${JSON.stringify(LIGHT_THEME_KEYS)}.indexOf(k)>-1?"light":"dark"}catch(e){}`;

/** variable weight — ลด @font-face หลายไฟล์ (แก้ Turbopack build บน Vercel) */
const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: "variable",
  variable: "--font-noto-sans-thai",
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  preload: false,
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  preload: false,
  subsets: ["latin"],
});

export function generateStaticParams() {
  return LOCALES.map((code) => ({ lang: code }));
}

export async function generateMetadata(): Promise<Metadata> {
  const [t, brand] = await Promise.all([getT("meta"), loadSiteBrand()]);
  return {
    applicationName: "CMB Neptune",
    title: brand.title,
    description: t("description"),
    appleWebApp: {
      capable: true,
      title: "CMB Neptune",
      statusBarStyle: "black-translucent",
    },
    icons: {
      icon: brand.faviconUrl,
      shortcut: brand.faviconUrl,
      apple: brand.appleTouchIconUrl,
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#070c13",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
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
      suppressHydrationWarning
      className={`${notoSansThai.variable} ${geistSans.variable} ${geistMono.variable} ${localeFontClass(locale)} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--bg-app)] text-[var(--text-primary)]">
        <MessagesBoundary namespaces={NAMESPACES}>
          <AppProviders>
            <PwaInstallBanner />
            <FeatureChromeShell>{children}</FeatureChromeShell>
          </AppProviders>
        </MessagesBoundary>
      </body>
    </html>
  );
}
