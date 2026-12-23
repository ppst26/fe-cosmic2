import type { Metadata, Viewport } from "next";
import { Noto_Sans_Thai, Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import "@/app/globals.css";
import "@/app/styles/lobby-palettes.css";
import "@/app/styles/cm2-lobby.css";
import "@/app/styles/member-surfaces.css";
import { RestoreTheme } from "@/lib/theme";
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
const THEME_INIT_SCRIPT = `(function(){
  var key=${JSON.stringify(THEME_STORAGE_KEY)}, k=${JSON.stringify(DEFAULT_THEME)};
  try {
    var saved=localStorage.getItem(key);
    if(saved && ${JSON.stringify(THEME_KEYS)}.includes(saved)) k=saved;
    if(!localStorage.getItem(key+":doom")){
      if(k==="graphite"){k="doom";localStorage.setItem(key,k)}
      localStorage.setItem(key+":doom","1");
    }
  } catch(e){}
  var d=document.documentElement;
  d.dataset.theme=k;
  d.dataset.mode=${JSON.stringify(LIGHT_THEME_KEYS)}.includes(k)?"light":"dark";
})();`;

/** variable weight — ลด @font-face หลายไฟล์ (แก้ Turbopack build บน Vercel) */
const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: "variable",
  variable: "--font-noto-sans-thai",
  display: "swap",
  preload: false,
});

// The active design uses this local Thai font. Preload its hashed asset instead
// of discovering /cm2/thai.woff2 only after the global stylesheet has loaded.
const cosmicThai = localFont({
  src: "../../public/cm2/thai.woff2",
  variable: "--font-cosmic-thai",
  weight: "100 900",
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
  themeColor: "#060809",
  width: "device-width",
  initialScale: 1,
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
      className={`${cosmicThai.variable} ${notoSansThai.variable} ${geistSans.variable} ${geistMono.variable} ${localeFontClass(locale)} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--bg-app)] text-[var(--text-primary)]">
        <RestoreTheme key={locale}/>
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
