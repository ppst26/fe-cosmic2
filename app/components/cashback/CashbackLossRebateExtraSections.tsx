"use client";

import React, { useMemo, useState } from "react";
import type { LossRebateData } from "@/lib/api/cashback";
import { useLossRebate } from "@/app/hooks/api/member";
import { ResourceGate } from "../ui/ResourceGate";
import { ChevronDownIcon } from "../ui/Icons";
import { COSMIC_PANEL_GLASS } from "../ui/cosmicButtonClasses";
import { LOSS_REBATE_HISTORY_PAGE_SIZE } from "@/lib/uiConstants";
import {
  formatLossRebateCurrency,
  formatLossRebateDateTime,
  formatLossRebatePercent,
} from "@/lib/format";
import type { LossRebateHistoryRow, LossRebateSummaryMock } from "@/app/types/cashback";
import { useT } from "@/lib/i18n/I18nProvider";
import { useFormat } from "@/lib/i18n/useFormat";
import { useLocale } from "@/lib/i18n/navigation";

/** ชื่อเดือนจาก id "YYYY-MM" ตามภาษา — th ใช้ label จาก API ตามเดิม */
function formatMonthOption(id: string, fallback: string, locale: string): string {
  if (locale === "th") return fallback;
  const [year, month] = id.split("-").map(Number);
  if (!year || !month) return fallback;
  return new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(new Date(year, month - 1, 1));
}

type CashbackLossRebateExtraSectionsProps = {
  summary?: LossRebateSummaryMock;
  history?: LossRebateHistoryRow[];
};

/**
 * สูตรคำนวณ + ตารางประวัติ + เงื่อนไขคืนยอดเสีย — ต่อท้าย CashbackPageContent แท็บเสีย
 */
export function CashbackLossRebateExtraSections({ summary, history }: CashbackLossRebateExtraSectionsProps) {
  const lossRebate = useLossRebate();
  const t = useT("cashback");
  return (
    <ResourceGate resource={lossRebate} loadingLabel={t("status.lossRebateLoading")} errorTitle={t("status.lossRebateError")}>
      {(data) => (
        <LossRebateSections
          lossRebate={data}
          summary={summary ?? data.summary}
          history={history ?? data.history}
        />
      )}
    </ResourceGate>
  );
}

/** เนื้อหาหลังโหลดเสร็จ — เดือนเริ่มต้นมาจาก lossRebate.months */
function LossRebateSections({
  lossRebate,
  summary,
  history,
}: {
  lossRebate: LossRebateData;
  summary: LossRebateSummaryMock;
  history: LossRebateHistoryRow[];
}) {
  const t = useT("cashback");
  const tc = useT("common");
  const fmt = useFormat();
  const locale = useLocale();
  const [monthId, setMonthId] = useState(lossRebate.months[0]?.id ?? "2026-09");
  const [historyPage, setHistoryPage] = useState(1);
  const [termsOpen, setTermsOpen] = useState(false);

  const filteredHistory = useMemo(
    () => history.filter((row) => row.monthId === monthId),
    [history, monthId],
  );

  const totalHistory = filteredHistory.length;
  const pageSize = LOSS_REBATE_HISTORY_PAGE_SIZE;
  const totalPages = Math.max(1, Math.ceil(totalHistory / pageSize));
  const currentPage = Math.min(Math.max(1, historyPage), totalPages);

  const pageRows = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredHistory.slice(start, start + pageSize);
  }, [filteredHistory, currentPage, pageSize]);

  const rangeStart = totalHistory === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const rangeEnd = Math.min(currentPage * pageSize, totalHistory);

  const pageNumbers = useMemo(
    () => Array.from({ length: totalPages }, (_, i) => i + 1),
    [totalPages],
  );

  const handleMonthChange = (nextMonthId: string) => {
    setMonthId(nextMonthId);
    setHistoryPage(1);
  };

  return (
    <div className="loss-rebate-page flex flex-col gap-5 border-t border-[var(--border-subtle)]/35 pt-5">
      <LossRebateFormulaSection summary={summary} />

      <section className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-medium text-[var(--text-primary)] sm:text-base">
            {t("lossRebate.historyTitle")}
          </h2>
          <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
            <select
              aria-label={t("lossRebate.selectMonth")}
              value={monthId}
              onChange={(e) => handleMonthChange(e.target.value)}
              className="rounded-[var(--radius-panel)] border border-[var(--border-subtle)]/60 bg-[var(--inner-card-fill)] px-2 py-1.5 text-xs text-[var(--text-primary)]"
            >
              {lossRebate.months.map((option) => (
                <option key={option.id} value={option.id}>{formatMonthOption(option.id, option.label, locale)}</option>
              ))}
            </select>
          </div>
        </div>

        <div className={`${COSMIC_PANEL_GLASS} tx-history-table-wrap overflow-hidden`}>
          <div className="tx-history-table__scroll">
            <table className="tx-history-table">
              <thead>
                <tr>
                  <th className="px-3 sm:px-4">{t("lossRebate.period")}</th>
                  <th className="px-3 text-right sm:px-4">{t("lossRebate.netLoss")}</th>
                  <th className="px-3 text-right sm:px-4">{t("lossRebate.bonusReceived")}</th>
                  <th className="hidden px-3 text-right sm:table-cell sm:px-4">{t("lossRebate.receivedDate")}</th>
                </tr>
              </thead>
              <tbody>
                {pageRows.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="tx-history-empty">
                      {t("lossRebate.empty")}
                    </td>
                  </tr>
                ) : (
                  pageRows.map((row) => (
                    <tr key={row.id}>
                      <td className="px-3 py-3 text-xs font-medium sm:px-4">{row.periodLabel}</td>
                      <td className="px-3 py-3 text-right text-xs tabular-nums sm:px-4">
                        {formatLossRebateCurrency(row.netLossThb)}
                      </td>
                      <td className="px-3 py-3 text-right text-xs font-medium tabular-nums sm:px-4">
                        {formatLossRebateCurrency(row.bonusThb)}
                      </td>
                      <td className="hidden px-3 py-3 text-right text-xs tabular-nums sm:table-cell sm:px-4">
                        {formatLossRebateDateTime(row.receivedAt)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {totalHistory > 0 && (
            <div className="flex flex-col gap-3 border-t border-[var(--border-subtle)]/40 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[var(--text-muted)]">
                {t("pagination.showing", { start: rangeStart, end: rangeEnd, total: fmt.records(totalHistory) })}
              </p>
              <nav className="flex items-center gap-1.5" aria-label={t("lossRebate.paginationAriaLabel")}>
                <PaginationButton
                  label={tc("pagination.prev")}
                  disabled={currentPage <= 1}
                  onClick={() => setHistoryPage((p) => Math.max(1, p - 1))}
                >
                  ‹
                </PaginationButton>
                {pageNumbers.map((num) => (
                  <PaginationButton
                    key={num}
                    label={tc("pagination.page", { page: num })}
                    active={num === currentPage}
                    onClick={() => setHistoryPage(num)}
                  >
                    {num}
                  </PaginationButton>
                ))}
                <PaginationButton
                  label={tc("pagination.next")}
                  disabled={currentPage >= totalPages}
                  onClick={() => setHistoryPage((p) => Math.min(totalPages, p + 1))}
                >
                  ›
                </PaginationButton>
              </nav>
            </div>
          )}
        </div>
      </section>

      <section className={`${COSMIC_PANEL_GLASS} overflow-hidden`}>
        <button
          type="button"
          onClick={() => setTermsOpen((open) => !open)}
          className="flex w-full items-center gap-2.5 px-4 py-3.5 text-left transition-colors hover:bg-[color-mix(in_srgb,var(--surface-hover)_40%,transparent)]"
          aria-expanded={termsOpen}
        >
          <span className="glass-card--soft flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-medium text-[var(--text-muted)]">
            i
          </span>
          <span className="flex-1 text-sm font-medium text-[var(--text-primary)]">{t("lossRebate.termsTitle")}</span>
          <ChevronDownIcon
            className={`h-4 w-4 text-[var(--icon-default)] transition-transform ${
              termsOpen ? "rotate-180" : ""
            }`}
          />
        </button>
        {termsOpen && (
          <ul className="space-y-2 border-t border-[var(--border-subtle)]/40 px-4 py-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
            {lossRebate.terms.map((line) => (
              <li key={line} className="flex gap-2">
                <span className="text-[var(--accent-primary)]" aria-hidden="true">
                  •
                </span>
                <span>{t(line)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function LossRebateFormulaSection({ summary }: { summary: LossRebateSummaryMock }) {
  const t = useT("cashback");
  return (
    <section className={`${COSMIC_PANEL_GLASS} px-4 py-4 sm:px-5`}>
      <h2 className="text-sm font-medium text-[var(--text-primary)]">{t("lossRebate.formula.title")}</h2>
      <div className="mt-4 flex flex-row items-center gap-1.5 sm:gap-2">
        <FormulaBlock
          label={t("lossRebate.formula.eligibleNetLoss")}
          value={formatLossRebateCurrency(summary.eligibleNetLossThb)}
        />
        <FormulaOperator symbol="×" />
        <FormulaBlock
          label={t("lossRebate.formula.rate")}
          value={formatLossRebatePercent(summary.rebateRatePercent)}
        />
        <FormulaOperator symbol="=" />
        <FormulaBlock
          label={t("lossRebate.formula.bonus")}
          value={formatLossRebateCurrency(summary.rebateBonusThb)}
          valueClassName="text-[var(--text-primary)]"
        />
      </div>
      <p className="mt-3 text-xs text-[var(--text-secondary)]">{t("lossRebate.formula.sampleNote")}</p>
    </section>
  );
}

function FormulaBlock({
  label,
  value,
  valueClassName = "text-[var(--text-primary)]",
}: {
  label: string;
  value: string;
  valueClassName?: string;
}) {
  return (
    <div className="glass-card--soft min-w-0 flex-1 rounded-[var(--radius-control)] px-2 py-2 sm:px-3 sm:py-2.5">
      <p className="line-clamp-2 text-xs leading-normal text-[var(--text-secondary)] sm:text-[13px]">{label}</p>
      <p className={`mt-0.5 text-xs font-medium tabular-nums sm:text-base ${valueClassName}`}>{value}</p>
    </div>
  );
}

function FormulaOperator({ symbol }: { symbol: string }) {
  return (
    <span
      className="flex h-7 w-7 shrink-0 items-center justify-center text-base font-medium text-[var(--text-muted)] sm:h-8 sm:w-8 sm:text-lg"
      aria-hidden="true"
    >
      {symbol}
    </span>
  );
}

function PaginationButton({
  children,
  label,
  active = false,
  disabled = false,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-current={active ? "page" : undefined}
      disabled={disabled}
      onClick={onClick}
      className={`cosmic-choice-btn flex h-9 min-w-9 items-center justify-center px-2 text-xs disabled:cursor-not-allowed disabled:opacity-40 ${
        active ? "is-active" : ""
      }`}
    >
      {children}
    </button>
  );
}
