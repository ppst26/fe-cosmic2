"use client";

import React, { Suspense, useState } from "react";
import Link from "@/lib/i18n/navigation";
import { useRouter } from "@/lib/i18n/navigation";
import { ArrowLeft } from "lucide-react";
import type { VipModalTabId } from "@/app/types/vip";
import { HeaderWithGameNav, Footer, FloatingControls, FeaturePageTitle } from "@/components/layout";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ThemeCustomizerModal } from "@/components/ThemeCustomizerModal";
import { VipPageContent } from "@/app/components/vip/VipPageContent";
import { parseVipPageTab, VIP_PAGE_TAB_QUERY_KEY } from "@/lib/vipRoutes";
import { useT } from "@/lib/i18n/I18nProvider";
import { useUrlTab } from "@/app/hooks/useUrlTab";

function VipPageInner() {
  const router = useRouter();
  const [activeCat, setActiveCat] = useState("vip");
  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);
  /** สลับแท็บทันที (state) แล้วค่อยสะท้อนลง URL ด้วย history.replaceState — ไม่รอ navigation */
  const [activeTab, handleSelectTab] = useUrlTab<VipModalTabId>(
    VIP_PAGE_TAB_QUERY_KEY,
    parseVipPageTab,
    "my-level",
  );

  return (
    <div className="min-h-screen flex flex-col page text-white selection:bg-purple-600 selection:text-[#0d141d]">
      <HeaderWithGameNav
        activeCat={activeCat}
        onSelectCat={setActiveCat}
        onOpenLogin={() => router.push("/")}
        onOpenRegister={() => router.push("/")}
        onOpenTheme={() => setIsThemeModalOpen(true)}
        onOpenDeposit={() => {}}
        onOpenWithdraw={() => {}}
      />

      <div className="md:hidden w-full border-b border-white/[0.06] bg-[var(--bg-nav)] sticky top-[var(--mobile-chrome-height,56px)] z-30">
        <div className="feature-page-container px-3 py-1 sm:px-4 lg:px-6 flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold text-zinc-300 hover:text-white bg-[var(--bg-surface-2)] hover:bg-[var(--surface-4)] transition-all border border-white/10 shrink-0"
            aria-label="กลับ"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">ย้อนกลับ</span>
          </Link>
          <Breadcrumb
            items={[
              { label: "หน้าหลัก", href: "/" },
              { label: "VIP / แร็งค์" },
            ]}
            className="py-0"
          />
        </div>
      </div>

      <main className="vip-page-shell feature-page-container flex-1 px-3 pt-2 sm:px-4 sm:pt-4 pb-8 sm:pb-10">
        <FeaturePageTitle className="hidden md:block">VIP / แร็งค์</FeaturePageTitle>
        <VipPageContent activeTab={activeTab} onSelectTab={handleSelectTab} />
      </main>

      <ThemeCustomizerModal
        isOpen={isThemeModalOpen}
        onClose={() => setIsThemeModalOpen(false)}
      />

      <Footer />
      <FloatingControls onOpenTheme={() => setIsThemeModalOpen(true)} onOpenChat={() => {}} />
    </div>
  );
}

/**
 * หน้า VIP / แร็งค์ — /vip
 */
export default function VipPage() {
  const t = useT("vip");
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center page text-sm text-[var(--text-muted)]">
          {t("status.loading")}
        </div>
      }
    >
      <VipPageInner />
    </Suspense>
  );
}
