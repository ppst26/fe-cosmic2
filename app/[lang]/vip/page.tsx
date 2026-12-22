"use client";

import { useFeatureChromeMode } from "@/components/layout/FeatureChromeContext";
import React, { Suspense, useState } from "react";
import { useAuthUI } from "@/context/AuthUIContext";
import { useDeposit } from "@/context/DepositContext";
import type { VipModalTabId } from "@/app/types/vip";
import { HeaderWithGameNav, Footer, FloatingControls } from "@/components/layout";
import { PageSubHeader } from "@/components/layout/PageSubHeader";
import { VipPageContent } from "@/app/components/vip/VipPageContent";
import { parseVipPageTab, VIP_PAGE_TAB_QUERY_KEY } from "@/lib/vipRoutes";
import { useT } from "@/lib/i18n/I18nProvider";
import { useUrlTab } from "@/app/hooks/useUrlTab";

function VipPageInner() {
  const { openLogin, openRegister } = useAuthUI();
  const { openDeposit, openWithdraw } = useDeposit();
  const [activeCat, setActiveCat] = useState("vip");
  /** สลับแท็บทันที (state) แล้วค่อยสะท้อนลง URL ด้วย history.replaceState — ไม่รอ navigation */
  const [activeTab, handleSelectTab] = useUrlTab<VipModalTabId>(
    VIP_PAGE_TAB_QUERY_KEY,
    parseVipPageTab,
    "my-level",
  );

  const mode = useFeatureChromeMode();
  if (mode === "hub") return <VipPageContent activeTab={activeTab} onSelectTab={handleSelectTab} embedded />;

  return (
    <div className="min-h-screen flex flex-col page text-white selection:bg-purple-600 selection:text-[#0d141d]">
      <HeaderWithGameNav
        activeCat={activeCat}
        onSelectCat={setActiveCat}
        onOpenLogin={openLogin}
        onOpenRegister={openRegister}
        onOpenDeposit={openDeposit}
        onOpenWithdraw={openWithdraw}
      />

      <PageSubHeader title="VIP" backHref="/" className="md:hidden" />

      <main className="vip-page-shell feature-page-container flex-1 pt-4 pb-8 sm:pb-10 px-[var(--layout-inline-gutter)]">
        <VipPageContent activeTab={activeTab} onSelectTab={handleSelectTab} />
      </main>


      <Footer />
      <FloatingControls onOpenChat={() => {}} />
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
