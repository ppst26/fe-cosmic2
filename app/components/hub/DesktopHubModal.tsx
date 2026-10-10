"use client";

import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import { OverlayPanel } from "./OverlayPanel";
import type { DesktopHubId, OpenHubOptions } from "./hubModalRegistry";
import { HUB_MODAL_TITLE_KEYS, getHubSheetSize } from "./hubModalRegistry";
import { useRouter } from "@/lib/i18n/navigation";
import { useT } from "@/lib/i18n/I18nProvider";

/** เนื้อหา hub โหลดแยก chunk ตอนเปิด — ไม่ลากทุกหน้า hub เข้า bundle หลักของทุก route */
const ActivitiesHubPageContent = dynamic(() =>
  import("@/app/components/activities/ActivitiesHubPageContent").then((m) => m.ActivitiesHubPageContent),
);
const PromotionsHubPageContent = dynamic(() =>
  import("@/app/components/promotions/PromotionsHubPageContent").then((m) => m.PromotionsHubPageContent),
);
const CashbackPageContent = dynamic(() =>
  import("@/app/components/cashback/CashbackPageContent").then((m) => m.CashbackPageContent),
);
const DesktopHubTransactionsBody = dynamic(() =>
  import("./DesktopHubTransactionsBody").then((m) => m.DesktopHubTransactionsBody),
);
const VipPageContent = dynamic(() =>
  import("@/app/components/vip/VipPageContent").then((m) => m.VipPageContent),
);

/**
 * hub ที่ black-purple ยังไม่มี component เนื้อหาแยก (อยู่ใน page.tsx) — พาไปหน้า stand-alone แทน modal
 */
const HUB_PAGE_FALLBACK_HREF: Partial<Record<DesktopHubId, string>> = {
  account: "/profile/account",
  referral: "/referral",
  "gems-store": "/gems-store",
  "check-in": "/missions/check-in",
};

interface DesktopHubModalProps {
  hubId: DesktopHubId | null;
  options: OpenHubOptions | undefined;
  onClose: () => void;
}

function HubPageRedirect({ href }: { href: string }) {
  const router = useRouter();
  useEffect(() => {
    router.replace(href, { scroll: false });
  }, [router, href]);
  return null;
}

/**
 * เนื้อหา hub ตาม id — ใช้ component หน้าเดิมของ black-purple แบบ embedded
 */
function HubModalBody({
  hubId,
  options,
}: {
  hubId: DesktopHubId;
  options: OpenHubOptions | undefined;
}) {
  return (
    <>
      {hubId === "promotions" ? <PromotionsHubPageContent /> : null}
      {hubId === "activities" ? <ActivitiesHubPageContent /> : null}
      {hubId === "cashback" ? (
        <CashbackPageContent
          key={`cashback-${options?.cashbackTab ?? "play"}`}
          embedded
          initialTab={options?.cashbackTab ?? "play"}
        />
      ) : null}
      {hubId === "transactions" ? (
        <DesktopHubTransactionsBody
          key={`tx-${options?.transactionKind ?? "deposit"}`}
          initialKind={options?.transactionKind ?? "deposit"}
        />
      ) : null}
      {hubId === "vip" ? (
        <VipPageContent
          key={`vip-${options?.vipTab ?? "my-level"}`}
          embedded
          activeTab={options?.vipTab ?? "my-level"}
          onSelectTab={() => undefined}
        />
      ) : null}
    </>
  );
}

/**
 * Modal hub บน desktop — โฮสต์เนื้อหาหน้าเดิมของ black-purple (ข้อมูลบัญชี / ชวนเพื่อน / ร้านค้า / เช็คอิน ใช้หน้า stand-alone)
 */
export function DesktopHubModal({ hubId, options, onClose }: DesktopHubModalProps) {
  const t = useT("nav");
  const fallbackHref = hubId ? HUB_PAGE_FALLBACK_HREF[hubId] : undefined;
  const hosted = hubId != null && !fallbackHref;

  const size = hubId ? getHubSheetSize(hubId) : "compact";
  const panelClassName =
    size === "wide"
      ? "md:max-w-[min(94vw,1040px)] md:min-h-[min(70dvh,560px)]"
      : "md:max-w-[min(92vw,720px)]";

  return (
    <>
      {hubId && fallbackHref ? <HubPageRedirect href={fallbackHref} /> : null}
      <OverlayPanel
        open={hosted}
        onClose={onClose}
        title={hubId ? t(HUB_MODAL_TITLE_KEYS[hubId]) : ""}
        panelClassName={panelClassName}
        zClassName="z-[85]"
      >
        {hubId && hosted ? <HubModalBody hubId={hubId} options={options} /> : null}
      </OverlayPanel>
    </>
  );
}
