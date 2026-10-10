import { withLocale } from "@/lib/i18n/routing";
import { getLocale, getT } from "@/lib/i18n/server";
import { COSMIC_BTN_PRIMARY } from "@/app/components/ui/cosmicButtonClasses";

/**
 * หน้าสำรองเมื่อเปิดแอปที่ติดตั้งแล้วแต่ไม่มีเน็ต
 * ถูกอ้างจาก fallback ของ service worker (precache ทุกภาษา)
 */
export default async function OfflinePage() {
  const locale = await getLocale();
  const t = await getT("errors");
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-3 bg-[#0b0b0b] px-6 text-center text-white">
      <h1 className="text-xl font-bold">{t("offline.title")}</h1>
      <p className="max-w-xs text-sm text-[var(--text-tertiary)]">{t("offline.description")}</p>
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- ตั้งใจโหลดใหม่ทั้งหน้า ไม่ใช้ client navigation ตอนออฟไลน์ */}
      <a href={withLocale("/", locale)} className={`${COSMIC_BTN_PRIMARY} mt-2 inline-flex min-h-11 items-center px-5 text-sm`}>
        {t("backHome")}
      </a>
    </main>
  );
}
