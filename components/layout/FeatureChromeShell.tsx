"use client";

import React from "react";
import dynamic from "next/dynamic";
import { useIsDesktop } from "@/app/components/hub/useIsDesktop";
import { hrefToHubId } from "@/app/components/hub/hubModalRegistry";
import { usePathname, useRouter } from "@/lib/i18n/navigation";
import { useAuthUI } from "@/context/AuthUIContext";
import { useDeposit } from "@/context/DepositContext";
import { HeaderWithGameNav } from "./HeaderWithGameNav";
import { Footer } from "./Footer";
import { FloatingControls } from "./FloatingControls";
import { FeatureChromeProvider } from "./FeatureChromeContext";

const FeatureDialogBackdrop = dynamic(() => import("./FeatureDialogBackdrop"), { ssr: false });
const DesktopHubModal = dynamic(() => import("@/app/components/hub/DesktopHubModal").then(m => m.DesktopHubModal));

/** หน้าฟีเจอร์แบบ standalone ที่ใช้ header + footer ชุดเดียวกัน (ไม่รวม lobby / lottery / play ซึ่งมี shell ของตัวเอง) */
const FEATURE_PREFIXES = [
  "/cashback",
  "/event",
  "/promotions",
  "/search",
  "/transactions",
  "/vip",
  "/gems-store",
  "/missions",
  "/profile",
  "/referral",
  "/reward",
] as const;

function isFeaturePath(pathname: string): boolean {
  return FEATURE_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

/** Desktop keeps the original route (including its tabs) inside the same modal used by the menu.
 *  Mobile keeps the shared standalone header and footer. */
export function FeatureChromeShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const desktop = useIsDesktop();
  const router = useRouter();
  const { openLogin, openRegister } = useAuthUI();
  const { openDeposit, openWithdraw } = useDeposit();

  if (!isFeaturePath(pathname)) return <>{children}</>;
  if (desktop) {
    const hubId = hrefToHubId(pathname);
    return (
      <>
        <FeatureDialogBackdrop />
        <FeatureChromeProvider value={hubId ? "hub" : "dialog"}>
          {hubId ? (
            <DesktopHubModal key={pathname} hubId={hubId} onClose={() => router.replace("/")}>
              {children}
            </DesktopHubModal>
          ) : children}
        </FeatureChromeProvider>
      </>
    );
  }

  return (
    <div className="feature-chrome-shell flex lg:hidden min-h-screen flex-col page text-white selection:bg-purple-600 selection:text-[#0d141d]">
      <HeaderWithGameNav
        activeCat={pathname.startsWith("/vip") ? "vip" : "home"}
        onSelectCat={() => {}}
        onOpenLogin={openLogin}
        onOpenRegister={openRegister}
        onOpenDeposit={openDeposit}
        onOpenWithdraw={openWithdraw}
      />
      <div className="feature-chrome-body flex min-w-0 flex-1 flex-col">
        <FeatureChromeProvider value="page">{children}</FeatureChromeProvider>
      </div>
      <Footer />
      <FloatingControls onOpenChat={() => {}} />
    </div>
  );
}
