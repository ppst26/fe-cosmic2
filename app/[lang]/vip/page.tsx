"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "@/lib/i18n/navigation";
import { useSearchParams } from "next/navigation";
import { useRouter } from "@/lib/i18n/navigation";
import { ArrowLeft } from "lucide-react";
import type { VipModalTabId } from "@/app/types/vip";
import { useAuth } from "@/context/AuthContext";
import { HeaderBar, Footer, FloatingControls } from "@/components/layout";
import { Breadcrumb } from "@/components/Breadcrumb";
import { VipPageContent } from "@/app/components/vip/VipPageContent";
import { parseVipPageTab, vipPageHref, VIP_PAGE_TAB_QUERY_KEY } from "@/lib/vipRoutes";

function RankPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isLoggedIn, isLoading } = useAuth();
  const [activeCat, setActiveCat] = useState("vip");
  const activeTab = parseVipPageTab(searchParams.get(VIP_PAGE_TAB_QUERY_KEY));

  useEffect(() => {
    if (isLoading) return;
    if (!isLoggedIn) {
      router.replace("/");
    }
  }, [isLoggedIn, isLoading, router]);

  const handleSelectTab = (tab: VipModalTabId) => {
    router.replace(vipPageHref(tab), { scroll: false });
  };

  if (isLoading || !isLoggedIn) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-white selection:bg-purple-600 selection:text-[#26262a]">
      <HeaderBar
        activeCat={activeCat}
        onSelectCat={setActiveCat}
        onOpenLogin={() => router.push("/")}
        onOpenRegister={() => router.push("/")}
        onOpenTheme={() => {}}
        onOpenDeposit={() => {}}
        onOpenWithdraw={() => {}}
      />

      <div className="w-full border-b border-white/[0.06] bg-[#141414]/70 backdrop-blur-md sticky top-[56px] sm:top-[64px] z-30">
        <div className="max-w-[1240px] mx-auto px-3 sm:px-4 lg:px-6 py-2 flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold text-zinc-300 hover:text-white bg-[#1b1b1b] hover:bg-[#252525] transition-all border border-white/10 shrink-0"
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
            showShare={true}
            className="py-0"
          />
        </div>
      </div>

      <main className="vip-page-shell flex-1 w-full max-w-[1240px] mx-auto px-3 sm:px-4 lg:px-6 py-4 pb-8 sm:pb-10">
        <VipPageContent activeTab={activeTab} onSelectTab={handleSelectTab} />
      </main>

      <Footer />
      <FloatingControls onOpenTheme={() => {}} onOpenChat={() => {}} />
    </div>
  );
}

/**
 * หน้า VIP / แร็งค์ — /rank (พอร์ตจาก glass /vip)
 */
export default function RankPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#0b0b0b] text-sm text-[var(--text-muted)]">
          กำลังโหลด...
        </div>
      }
    >
      <RankPageInner />
    </Suspense>
  );
}
