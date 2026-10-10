"use client";

import React, { useMemo, useState } from "react";
import type { CashbackPanelsData } from "@/lib/api/cashback";
import { useCashbackPanels, usePrefetchCashbackTabs } from "@/app/hooks/api/member";
import { useWallet } from "@/app/hooks/api/account";
import { formatCashbackCurrency, formatCashbackPercent } from "@/lib/format";
import type { CashbackPanelMock, CashbackTabId } from "@/app/types/cashback";
import { useT } from "@/lib/i18n/I18nProvider";
import { ResourceGate } from "../ui/ResourceGate";
import { RefundIcon } from "../ui/Icons";
import { CosmicLineTabs } from "../ui/CosmicLineTabs";
import { CashbackLossRebateExtraSections } from "./CashbackLossRebateExtraSections";

interface CashbackPageContentProps {
  initialTab?: CashbackTabId;
  /** แสดงใน DesktopHubModal — ซ่อนหัวข้อซ้ำกับ chrome modal */
  embedded?: boolean;
}

/**
 * เนื้อหาหน้าคืนยอด — แท็บเล่น / เสีย ตาม mock UI
 * ใช้ใน app/cashback/page.tsx และ DesktopHubModal
 */
export function CashbackPageContent({
  initialTab = "play",
  embedded = false,
}: CashbackPageContentProps) {
  const cashbackPanels = useCashbackPanels();
  usePrefetchCashbackTabs();
  const t = useT("cashback");
  return (
    <ResourceGate resource={cashbackPanels} loadingLabel={t("status.panelsLoading")} errorTitle={t("status.panelsError")}>
      {(data) => (
        <CashbackPanelsView cashbackPanels={data} initialTab={initialTab} embedded={embedded} />
      )}
    </ResourceGate>
  );
}

/** เนื้อหาหลังโหลดเสร็จ — panel เริ่มต้นมาจาก API แล้วอัปเดตในเครื่องหลังกดรับ */
function CashbackPanelsView({
  cashbackPanels,
  initialTab,
  embedded,
}: {
  cashbackPanels: CashbackPanelsData;
  initialTab: CashbackTabId;
  embedded: boolean;
}) {
  const wallet = useWallet();
  const t = useT("cashback");
  const [tab, setTab] = useState<CashbackTabId>(initialTab);
  const [playPanel, setPlayPanel] = useState(cashbackPanels.play);
  const [lossPanel, setLossPanel] = useState(cashbackPanels.loss);

  const panel = tab === "play" ? playPanel : lossPanel;

  const detailRows = useMemo(
    () => [
      { icon: "percent" as const, label: t("rules.rate"), value: formatCashbackPercent(panel.ratePercent) },
      { icon: "wallet" as const, label: t("rules.min"), value: formatCashbackCurrency(panel.minThb) },
      {
        icon: "wallet" as const,
        label: t("rules.maxPerClaim"),
        value: formatCashbackCurrency(panel.maxPerClaimThb),
      },
      { icon: "cycle" as const, label: t("rules.cycle"), value: t(panel.cycleLabelKey) },
    ],
    [panel, t],
  );

  const handleClaim = () => {
    if (!panel.canClaim || panel.claimableThb <= 0) return;
    const reset = (prev: CashbackPanelMock) => ({
      ...prev,
      claimableThb: 0,
      canClaim: false,
      statusHintKey: "panel.claimed" as const,
      claimButtonLabelKey: "panel.claimed" as const,
    });
    if (tab === "play") setPlayPanel(reset);
    else setLossPanel(reset);
    // TODO(api): POST claim cashback แล้วใช้ panels จาก response · ยอดที่รับเข้ากระเป๋าหลัก
    wallet.refresh();
  };

  return (
    <div className="flex flex-col gap-5 pb-6">
      <CosmicLineTabs
        tabs={cashbackPanels.tabs.map((item) => ({ id: item.id, label: t(item.labelKey) }))}
        activeId={tab}
        onSelect={setTab}
        ariaLabel={t("tabs.ariaLabel")}
        columns={2}
      />

      <section className="flex flex-col items-center px-2 pt-2 text-center" aria-live="polite">
        <div className="relative flex h-[88px] w-[88px] items-center justify-center">
          <span
            className="pointer-events-none absolute inset-0 rounded-full border-2 border-[var(--icon-active)]/45"
            aria-hidden="true"
          />
          <RefundIcon className="h-11 w-11 text-[var(--icon-active)]" />
          <span className="absolute text-xl font-medium text-[var(--icon-active)]" aria-hidden="true">
            ฿
          </span>
        </div>
        <p className="mt-3 text-xs font-medium text-[var(--text-secondary)]">{t("panel.claimableAmount")}</p>
        <p className="mt-1 text-3xl font-medium tabular-nums text-[var(--icon-active)] sm:text-4xl">
          {formatCashbackCurrency(panel.claimableThb)}
        </p>
        <p className="mt-1 text-xs text-[var(--text-muted)]">{t(panel.statusHintKey)}</p>
      </section>

      <section
        className={
          embedded
            ? "hub-desktop-card px-4 py-4 sm:px-5"
            : "vip-panel-card px-4 py-4 sm:px-5"
        }
        aria-labelledby="cashback-detail-heading"
      >
        <h2 id="cashback-detail-heading" className="text-base font-medium text-[var(--text-primary)]">
          {t(panel.titleKey)}
        </h2>
        <p className="mt-0.5 text-xs text-[var(--text-muted)]">{t(panel.subtitleKey)}</p>

        <ul className="mt-4 flex flex-col gap-3">
          {detailRows.map((row) => (
            <li
              key={row.label}
              className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)]/35 pb-3 last:border-b-0 last:pb-0"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <DetailRowIcon kind={row.icon} />
                <span className="text-sm text-[var(--text-secondary)]">{row.label}</span>
              </div>
              <span className="shrink-0 text-sm font-medium tabular-nums text-[var(--text-primary)]">
                {row.value}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <button
        type="button"
        disabled={!panel.canClaim || panel.claimableThb <= 0}
        onClick={handleClaim}
        className={`w-full text-sm sm:text-base ${
          panel.canClaim && panel.claimableThb > 0
            ? "btn-primary"
            : "rounded-[var(--radius-panel)] bg-[color-mix(in_srgb,var(--icon-active)_28%,var(--surface-mid))] font-medium text-[color-mix(in_srgb,var(--icon-active)_75%,var(--text-muted))] disabled:cursor-not-allowed"
        } disabled:opacity-45`}
      >
        {t(panel.claimButtonLabelKey)}
      </button>

      {tab === "loss" ? <CashbackLossRebateExtraSections /> : null}
    </div>
  );
}

function DetailRowIcon({ kind }: { kind: "percent" | "wallet" | "cycle" }) {
  const className = "h-5 w-5 shrink-0 text-[var(--icon-active)]";
  if (kind === "percent") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
        <circle cx="7" cy="7" r="2.5" />
        <circle cx="17" cy="17" r="2.5" />
        <path d="M19 5 5 19" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "wallet") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
        <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5.5A2.5 2.5 0 0 1 3 16.5V7.5Z" />
        <path d="M17 12h4v4h-4a2 2 0 0 1 0-4Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4l2.5 2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
