"use client";

import { isMockMode } from "@/lib/api/mock";
import { useLocale, usePathname } from "@/lib/i18n/navigation";
import React from "react";
import dynamic from "next/dynamic";
import { OverlayPanel } from "./OverlayPanel";
import type { DesktopHubId, OpenHubOptions } from "./hubModalRegistry";
import { HUB_MODAL_TITLE_KEYS, getHubSheetSize } from "./hubModalRegistry";
import { useT } from "@/lib/i18n/I18nProvider";

/** เนื้อหา hub โหลดแยก chunk ตอนเปิด — ไม่ลากทุกหน้า hub เข้า bundle หลักของทุก route */
const PromotionsHubPageContent = dynamic(() =>
  import("@/app/components/promotions/PromotionsHubPageContent").then((m) => m.PromotionsHubPageContent),
);
const ActivitiesHubPageContent = dynamic(() =>
  import("@/app/components/activities/ActivitiesHubPageContent").then((m) => m.ActivitiesHubPageContent),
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

const ProfileAccountPageContent = dynamic(() =>
  import("@/app/components/profile/ProfileAccountPageContent").then((m) => m.ProfileAccountPageContent),
);
const ReferralPageContent = dynamic(() =>
  import("@/app/components/referral/ReferralPageContent").then((m) => m.ReferralPageContent),
);
const GemsStorePageContent = dynamic(() =>
  import("@/app/components/gems-store/GemsStorePageContent").then((m) => m.GemsStorePageContent),
);
const DailyCheckInPageContent = dynamic(() =>
  import("@/app/components/missions/DailyCheckInPageContent").then((m) => m.DailyCheckInPageContent),
);

interface DesktopHubModalProps {
  hubId: DesktopHubId | null;
  options?: OpenHubOptions;
  children?: React.ReactNode;
  onClose: () => void;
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
      {hubId === "held" ? <HeldBalance /> : null}
      {hubId === "account" ? <ProfileAccountPageContent embedded /> : null}
      {hubId === "referral" ? <ReferralPageContent embedded /> : null}
      {hubId === "gems-store" ? <GemsStorePageContent embedded /> : null}
      {hubId === "check-in" ? <DailyCheckInPageContent embedded /> : null}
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
 * Modal hub บน desktop — โฮสต์เนื้อหาหน้าเดิมของ black-purple แบบ embedded ครบทุก hub
 */
function HeldBalance() {
  const en = useLocale() === "en";
  return <section className="space-y-5 py-3 text-center">
    <div className="space-y-2 rounded-[var(--radius-card)] dialog-surface p-4">
      <p>{en ? "Held funds" : "ยอดเงินค้าง"}</p>
      <strong className="text-2xl">{isMockMode() ? "฿ 0.00" : "—"}</strong>
      <p className="text-sm text-[var(--text-secondary)]">{en ? "Deposits made during an active promotion have not yet reached your main wallet." : "เงินที่โอนเข้ามาระหว่างติดโปรโมชั่น ยังไม่เข้ากระเป๋าหลัก"}</p>
    </div>
    <p>{isMockMode() ? en ? "No held funds" : "ไม่มียอดเงินค้าง" : en ? "Balance unavailable" : "ยังไม่มีข้อมูลยอดค้าง"}</p>
  </section>;
}

const featureSizes: Partial<Record<DesktopHubId,string>> = {
  held: "md:max-w-[440px] md:h-[min(90dvh,320px)]",
  transactions: "md:max-w-[1040px] md:h-[min(88dvh,792px)]",
  vip: "md:max-w-[1040px] md:h-[min(88dvh,701px)]",
  referral: "md:max-w-[1040px] md:h-[min(88dvh,708px)]",
  "check-in": "h-[min(88dvh,741px)] md:max-w-[640px] md:h-[min(88dvh,661px)]",
  "gems-store": "md:max-w-[640px] md:h-[min(88dvh,660px)]",
};

export function DesktopHubModal({ hubId, options, onClose, children }: DesktopHubModalProps) {
  const t = useT("nav");
  const feature = usePathname() !== "/";
  const en = useLocale() === "en";
  const heldTitle = en ? "Held wallet" : "กระเป๋ายอดค้าง";
  const hosted = hubId != null;

  const size = hubId ? getHubSheetSize(hubId) : "compact";
  const panelClassName =
    hubId === "account" ? "self-center max-w-[min(92vw,480px)] rounded-[24px] md:max-w-[min(92vw,480px)] md:h-[min(90dvh,680px)]"
      : hubId === "transactions" || hubId === "vip" ? "md:max-w-[min(94vw,1040px)] md:h-[min(92dvh,752px)]"
      : size === "wide"
      ? "md:max-w-[min(94vw,1040px)] md:min-h-[min(70dvh,560px)]"
      : "md:max-w-[min(92vw,720px)]";

  return (
    <>
      <OverlayPanel
        open={hosted}
        onClose={onClose}
        title={hubId === "held" ? heldTitle : hubId ? t(HUB_MODAL_TITLE_KEYS[hubId]) : ""}
        closeAriaLabel={hubId === "held" ? (en ? "Close held wallet" : "ปิดกระเป๋ายอดค้าง") : undefined}
        panelClassName={feature && hubId ? featureSizes[hubId] ?? panelClassName : panelClassName}
        zClassName="z-[85]"
      >
        {children ?? (hubId ? <HubModalBody hubId={hubId} options={options} /> : null)}
      </OverlayPanel>
    </>
  );
}
