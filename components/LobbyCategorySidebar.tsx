"use client";

import Image from "next/image";
import Link from "@/lib/i18n/navigation";
import { usePathname } from "@/lib/i18n/navigation";
import { useT } from "@/lib/i18n/I18nProvider";
import { CATEGORIES_DATA } from "@/app/data/lobbyMockData";
import { resolveLobbyCategoryFromPath } from "@/app/lib/lobbyCategoryFromPath";
import { LOBBY_CATEGORY_ICON } from "@/lib/menuIconGold";

/**
 * เมนูหมวดแนวตั้งฝั่งซ้ายบนมือถือสำหรับหน้าหมวดเกม — กดแล้วเปลี่ยน route ไปหน้าหมวดนั้น (ไม่ใช่สลับในหน้าเดิม)
 * หน้าที่ active อ่านจาก pathname · markup/สไตล์เดียวกับ sidebar ใน GameLobbySection · ใช้ใน GamingCategoryLayout (เฉพาะ md:hidden)
 */
export function LobbyCategorySidebar({ className = "" }: { className?: string }) {
  const t = useT("home");
  const pathname = usePathname();
  const activeId = resolveLobbyCategoryFromPath(pathname, CATEGORIES_DATA);

  return (
    <aside className={`${className} sticky top-[calc(var(--mobile-chrome-height,56px)+12px)] z-30 w-[66px] shrink-0 self-start overflow-y-auto min-[390px]:w-[72px] sm:w-[86px] max-h-[calc(100dvh-var(--mobile-chrome-height,56px)-96px)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}>
      <nav className="space-y-2" aria-label={t("categoryNav.ariaLabel")}>
        {CATEGORIES_DATA.map((cat) => {
          const active = activeId === cat.id;
          return (
            <Link
              key={cat.id}
              href={cat.href}
              className={["tab-btn tab-btn--sidebar no-underline", active ? "active" : ""].join(" ")}
              aria-current={active ? "page" : undefined}
            >
              <div className="icon relative h-6 w-6 shrink-0 sm:h-8 sm:w-8">
                <Image
                  src={LOBBY_CATEGORY_ICON[cat.id]}
                  alt=""
                  fill
                  sizes="32px"
                  className={["object-contain transition-all", active ? "" : "opacity-85"].join(" ")}
                />
              </div>
              <span
                className={[
                  "label mt-0.5 block whitespace-nowrap text-[10px] font-medium leading-none sm:text-[11px]",
                  active ? "" : "text-white/90",
                ].join(" ")}
              >
                {t(cat.labelKey)}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
