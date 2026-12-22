"use client";

import { isMockMode } from "@/lib/api/mock";
import { useLocale, usePathname } from "@/lib/i18n/navigation";
import React, { useMemo, useState } from "react";
import type { CashbackPanelsData } from "@/lib/api/cashback";
import { useCashbackPanels, usePrefetchCashbackTabs } from "@/app/hooks/api/member";
import { useMemberWallet } from "@/app/hooks/api/memberWallet";
import { weekDay } from "@/lib/api/memberPreview";
import { claimCashback } from "@/lib/api/cashback";
import { useToastOptional } from "@/context/ToastContext";
import { formatCashbackCurrency, formatCashbackPercent } from "@/lib/format";
import type { CashbackPanelMock, CashbackTabId } from "@/app/types/cashback";
import { useT } from "@/lib/i18n/I18nProvider";
import { ResourceGate } from "../ui/ResourceGate";
import { CosmicLineTabs } from "../ui/CosmicLineTabs";
import { CashbackLossRebateExtraSections } from "./CashbackLossRebateExtraSections";
import {
  CashbackClaimRow,
  CashbackHighlightCard,
  CashbackInsightPeriodTabs,
  CashbackPanelShell,
  CashbackRulesTableSection,
  type CashbackInsightPeriodId,
} from "./CashbackPageLayout";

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
        <CashbackPanelsView refresh={cashbackPanels.refresh} cashbackPanels={data} initialTab={initialTab} embedded={embedded} />
      )}
    </ResourceGate>
  );
}

/** เนื้อหาหลังโหลดเสร็จ — panel เริ่มต้นมาจาก API แล้วอัปเดตในเครื่องหลังกดรับ */
function CashbackPanelsView({
  refresh,
  cashbackPanels,
  initialTab,
  embedded,
}: {
  refresh: () => unknown;
  cashbackPanels: CashbackPanelsData;
  initialTab: CashbackTabId;
  embedded: boolean;
}) {
  const feature = usePathname() !== "/";
  const en = useLocale() === "en";
  const wallet = useMemberWallet();
  const t = useT("cashback");
  const [tab, setTab] = useState<CashbackTabId>(initialTab);
  const [insightPeriod, setInsightPeriod] = useState<CashbackInsightPeriodId>("all");
  const [refreshing, setRefreshing] = useState(false);
  const [claiming, setClaiming] = useState(false);
  const { showToast } = useToastOptional();
  const [playPanel, setPlayPanel] = useState(cashbackPanels.play);
  const [lossPanel, setLossPanel] = useState(cashbackPanels.loss);

  const basePanel = tab === "play" ? playPanel : feature && isMockMode() ? { ...lossPanel, ratePercent: 5, minThb: 100 } : lossPanel;
  const day = wallet.rewards.data.asOf;
  const claimId = tab + ":" + (tab === "play" ? day : day - weekDay(day));
  const claimed = wallet.rewards.data.events.some(row => row.id === claimId);
  const panel = wallet.rewards.feature ? {
    ...basePanel, canClaim: !claimed && basePanel.canClaim && basePanel.claimableThb >= basePanel.minThb,
    claimableThb: claimed ? 0 : basePanel.claimableThb,
  } : basePanel;
  const unavailable = feature && !panel.canClaim && panel.statusHintKey === "panel.nothingToClaim"
    ? (en ? "Not open for claims yet" : "ยังไม่เปิดให้รับ") : null;

  const ruleRows = useMemo(
    () => [
      { id: "rate", label: t("rules.rate"), value: formatCashbackPercent(panel.ratePercent) },
      { id: "min", label: t("rules.min"), value: formatCashbackCurrency(panel.minThb) },
      { id: "max", label: t("rules.maxPerClaim"), value: feature && !panel.maxPerClaimThb ? (en ? "Unlimited" : "ไม่จำกัด") : formatCashbackCurrency(panel.maxPerClaimThb) },
      { id: "cycle", label: t("rules.cycle"), value: feature && tab === "loss" ? (en ? "Weekly" : "ทุกสัปดาห์") : t(panel.cycleLabelKey) },
    ],
    [panel, t, feature, en, tab],
  );

  /** รับคืนยอด — เรียก claimCashback (mock → POST /api/cashback/claim) แล้วใช้ panel จาก response */
  const handleClaim = async () => {
    if (claiming || !panel.canClaim || panel.claimableThb <= 0) return;
    setClaiming(true);
    const res = await claimCashback({ kind: tab });
    setClaiming(false);
    if (!res.ok) {
      showToast(res.error, "error");
      return;
    }
    if (wallet.rewards.feature) {
      await wallet.rewards.update(state => ({ ...state, credits: state.credits + panel.claimableThb }), tab, claimId);
      showToast(en ? "Credits added to your wallet" : "รับเครดิตเข้ากระเป๋าแล้ว", "success");
    }
    const next: CashbackPanelMock = res.data.panel;
    if (tab === "play") setPlayPanel(next);
    else setLossPanel(next);
    wallet.refresh();
  };

  const handleRefresh = () => {
    setRefreshing(true);
    if (feature) refresh();
    wallet.refresh();
    window.setTimeout(() => setRefreshing(false), 400);
  };

  return (
    <div className={feature ? "mx-auto flex w-full max-w-[1152px] flex-col gap-4 pb-6" : "flex flex-col gap-5 pb-6"}>
      <CosmicLineTabs
        tabs={cashbackPanels.tabs.map((item) => ({ id: item.id, label: t(item.labelKey) }))}
        activeId={tab}
        onSelect={setTab}
        ariaLabel={t("tabs.ariaLabel")}
        columns={2}
      />

      <CashbackPanelShell embedded={embedded}>
        {feature && <header className="space-y-1 text-center">
          <h2 className="font-bold">{t(panel.titleKey)}</h2>
          <p className="text-sm text-[var(--text-secondary)]">{t(panel.subtitleKey)}</p>
        </header>}
        <CashbackClaimRow
          amountLabel={t("panel.claimableAmount")}
          amount={formatCashbackCurrency(panel.claimableThb)}
          statusHint={unavailable ?? t(panel.statusHintKey)}
          claimLabel={unavailable ?? t(panel.claimButtonLabelKey)}
          canClaim={panel.canClaim && panel.claimableThb > 0 && !claiming}
          onClaim={handleClaim}
          onRefresh={handleRefresh}
          refreshing={refreshing}
        />

        {!feature && <CashbackInsightPeriodTabs activeId={insightPeriod} onSelect={setInsightPeriod} />}

        <CashbackHighlightCard
          primaryLabel={t("panel.accumulatedThisCycle")}
          primaryValue={formatCashbackCurrency(panel.claimableThb)}
          secondaryValue={formatCashbackPercent(panel.ratePercent)}
          secondaryHint={t("rules.rate")}
        />

        <CashbackRulesTableSection title={t("rules.title")} rows={ruleRows} />
      </CashbackPanelShell>

      {tab === "loss" && (feature ? (
        <section className="surface space-y-3 rounded-[var(--radius-panel)] p-4">
          <h2 className="font-bold">{en ? "Loss rebate terms" : "เงื่อนไขการคืนยอดเสีย"}</h2>
          <ul className="list-disc space-y-2 pl-4 text-sm text-[var(--text-secondary)]">
            <li>{en ? "Based on eligible net losses for the calculation period." : "คืนยอดเสียคำนวณจากยอดเสียสุทธิที่เข้าเงื่อนไขในรอบที่กำหนด"}</li>
            <li>{en ? "Claim during the specified window or your bonus will expire." : "ต้องกดรับโบนัสภายในระยะเวลาที่ระบบเปิดรับ มิฉะนั้นโบนัสจะหมดอายุ"}</li>
            <li>{en ? "Rates and terms are subject to site announcements." : "อัตราคืนและเงื่อนไขอาจเปลี่ยนแปลงตามประกาศของเว็บไซต์"}</li>
          </ul>
        </section>
      ) : <CashbackLossRebateExtraSections />)}
    </div>
  );
}
