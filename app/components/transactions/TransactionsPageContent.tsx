"use client";

import React, { useMemo, useState } from "react";
import type { TransactionKind } from "@/app/types/transaction";
import { TRANSACTION_KIND_TABS } from "@/app/data/transactionsMockData";
import { useMemberPreview } from "@/app/hooks/api/memberPreview";
import { rewardRows } from "@/lib/api/memberLedger";
import { useMemberHistory } from "@/app/hooks/api/memberHistory";
import { usePrefetchTransactionKinds, useTransactions } from "@/app/hooks/api/transactions";
import { ResourceGate } from "@/app/components/ui/ResourceGate";
import {
  filterTransactionsByDateRange,
  countPromotionClaims,
  sumBetStakeTotal,
  sumBetWinLossTotal,
  sumCompletedDepositAmount,
  sumCompletedWithdrawAmount,
} from "@/lib/domain/transactions";
import { TRANSACTION_BET_PAGE_SIZE } from "@/lib/uiConstants";
import { useT } from "@/lib/i18n/I18nProvider";
import { getDefaultTransactionDateRange } from "@/app/lib/transactionDateUtils";
import { TransactionKindTabs } from "./TransactionKindTabs";
import { TransactionDateFilter } from "./TransactionDateFilter";
import { TransactionHistoryTable } from "./TransactionHistoryTable";
import { TransactionHistoryPagination } from "./TransactionHistoryPagination";
import { COSMIC_PANEL_GLASS } from "../ui/cosmicButtonClasses";
import { cn } from "@/lib/utils";

interface TransactionsPageContentProps {
  activeKind: TransactionKind;
  onSelectKind: (kind: TransactionKind) => void;
  /** ไม่ใช้แล้ว — ResourceGate แสดง LoginPrompt เองเมื่อ idle (คงไว้ให้ผู้เรียกเดิมไม่พัง) */
  isAuthenticated?: boolean;
  embedded?: boolean;
  /** ใน Wallet modal — ฟิลเตอร์แถบเดียว ตัวอักษรเล็กลง */
  compact?: boolean;
  /** Wallet modal — ปรับ overflow ของ panel เมื่อเปิดปฏิทิน */
  onDatePickerOpenChange?: (open: boolean) => void;
}

/**
 * เนื้อหาหน้ารายการธุรกรรม — แท็บ · ฟิลเตอร์วันที่ · ตาราง ( /transactions · hub )
 */
export function TransactionsPageContent({
  activeKind,
  onSelectKind,
  embedded = false,
  compact = false,
  onDatePickerOpenChange,
}: TransactionsPageContentProps) {
  const t = useT("transactions");
  const defaultRange = useMemo(() => getDefaultTransactionDateRange(), []);
  const [datePickerOpen, setDatePickerOpen] = useState(false);

  const [draftFrom, setDraftFrom] = useState(defaultRange.from);
  const [draftTo, setDraftTo] = useState(defaultRange.to);
  const [appliedFrom, setAppliedFrom] = useState(defaultRange.from);
  const [appliedTo, setAppliedTo] = useState(defaultRange.to);
  const [betPage, setBetPage] = useState(1);

  /** server กรองตามประเภท + ช่วงวันที่ (mock กรองใน lib/api) */
  const transactions = useTransactions(activeKind, appliedFrom, appliedTo);
  usePrefetchTransactionKinds(activeKind, appliedFrom, appliedTo);
  const { feature, cashierRows, ledger } = useMemberHistory();
  const rewards = useMemberPreview();
  const items = useMemo(() => {
    const rows = transactions.data ?? [];
    if (!feature || !rewards.feature) return rows;
    const additions = activeKind === "promotion" ? rewardRows(rewards.data.events, rewards.en)
      : activeKind === "bet" ? ledger.rows : cashierRows.filter(row => row.kind === activeKind);
    const recent = filterTransactionsByDateRange(additions, appliedFrom, appliedTo);
    return [...recent, ...rows].sort((a,b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
  }, [transactions.data, feature, cashierRows, ledger.rows, rewards.feature, rewards.data.events, rewards.en, activeKind, appliedFrom, appliedTo]);

  /** เปลี่ยนแท็บหรือช่วงวันที่ → กลับหน้า 1 (ปรับ state ระหว่าง render แทน effect) */
  const pageResetKey = `${activeKind}|${appliedFrom.getTime()}|${appliedTo.getTime()}`;
  const [prevPageResetKey, setPrevPageResetKey] = useState(pageResetKey);
  if (prevPageResetKey !== pageResetKey) {
    setPrevPageResetKey(pageResetKey);
    setBetPage(1);
  }

  const betTotalPages = Math.max(1, Math.ceil(items.length / TRANSACTION_BET_PAGE_SIZE));
  const betPageSafe = Math.min(Math.max(1, betPage), betTotalPages);

  const tableItems = useMemo(() => {
    if (activeKind !== "bet") return items;
    const start = (betPageSafe - 1) * TRANSACTION_BET_PAGE_SIZE;
    return items.slice(start, start + TRANSACTION_BET_PAGE_SIZE);
  }, [activeKind, items, betPageSafe]);

  const handleClear = () => {
    const next = getDefaultTransactionDateRange();
    setDraftFrom(next.from);
    setDraftTo(next.to);
    setAppliedFrom(next.from);
    setAppliedTo(next.to);
  };

  const handleSearch = () => {
    setAppliedFrom(draftFrom);
    setAppliedTo(draftTo);
  };

  const formatMoney = (value: number) =>
    new Intl.NumberFormat("th-TH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);

  const shellClass = cn(
    "tx-history-panel",
    embedded && "tx-history-panel--embedded",
    compact && "tx-history-panel--compact",
    !embedded && !feature && `${COSMIC_PANEL_GLASS} px-3.5 py-4 sm:px-4`,
  );

  return (
    <div className="flex min-h-0 flex-col gap-4">
      <section className={shellClass}>
        <TransactionKindTabs
          tabs={TRANSACTION_KIND_TABS}
          activeKind={activeKind}
          onSelect={onSelectKind}
        />

        <TransactionDateFilter
          draftFrom={draftFrom}
          draftTo={draftTo}
          compact={compact}
          inlineCalendar={embedded}
          onPickerOpenChange={(open) => {
            setDatePickerOpen(open);
            onDatePickerOpenChange?.(open);
          }}
          onDraftChange={(from, to) => {
            setDraftFrom(from);
            setDraftTo(to);
          }}
          onSearch={handleSearch}
          onClear={handleClear}
        />

        {embedded && datePickerOpen ? null : (
        <ResourceGate resource={transactions} loadingLabel={t("loading")} errorTitle={t("loadError")}>
          {() => (
          <>
            <TransactionHistoryTable kind={activeKind} items={tableItems} />

            {activeKind === "bet" ? (
              <TransactionHistoryPagination
                page={betPageSafe}
                totalPages={betTotalPages}
                onPageChange={setBetPage}
              />
            ) : null}

            {!feature && activeKind === "deposit" ? (
              <div className="tx-history-summary">
                <span>{t("summary.depositTotal")}</span>
                <span className="font-medium tabular-nums text-[var(--success)]">
                  {formatMoney(sumCompletedDepositAmount(items))} ฿
                </span>
              </div>
            ) : null}

            {!feature && activeKind === "withdraw" ? (
              <div className="tx-history-summary">
                <span>{t("summary.withdrawTotal")}</span>
                <span className="font-medium tabular-nums text-[var(--success)]">
                  {formatMoney(sumCompletedWithdrawAmount(items))} ฿
                </span>
              </div>
            ) : null}

            {activeKind === "promotion" ? (
              <div className="tx-history-summary">
                <span>{t("summary.promotionClaims")}</span>
                <span className="font-medium tabular-nums text-[var(--success)]">
                  {countPromotionClaims(items)}
                </span>
              </div>
            ) : null}

            {activeKind === "bet" ? (
              <div className="flex flex-col gap-2 pt-1">
                <div className="tx-history-summary">
                  <span>{t("summary.winLossTotal")}</span>
                  <span
                    className={cn(
                      "font-medium tabular-nums",
                      sumBetWinLossTotal(items) < 0
                        ? "text-[var(--destructive)]"
                        : "text-[var(--success)]",
                    )}
                  >
                    {formatMoney(sumBetWinLossTotal(items))} ฿
                  </span>
                </div>
                <div className="tx-history-summary">
                  <span>{t("summary.stakeTotal")}</span>
                  <span className="font-medium tabular-nums text-[var(--success)]">
                    {formatMoney(sumBetStakeTotal(items))} ฿
                  </span>
                </div>
              </div>
            ) : null}
          </>
          )}
        </ResourceGate>
        )}
      </section>
    </div>
  );
}
