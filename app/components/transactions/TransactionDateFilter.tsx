"use client";

import React, { useState } from "react";
import { Calendar } from "lucide-react";
import { formatTransactionDateRangeLabel } from "@/app/lib/transactionDateUtils";
import { TransactionDateRangeDialog } from "./TransactionDateRangeDialog";
import { useT } from "@/lib/i18n/I18nProvider";
import { useLocale } from "@/lib/i18n/navigation";

interface TransactionDateFilterProps {
  draftFrom: Date;
  draftTo: Date;
  onDraftChange: (from: Date, to: Date) => void;
  onSearch: () => void;
  onClear: () => void;
  compact?: boolean;
  /** Wallet modal — ปฏิทินฝังใน panel แทน overlay */
  inlineCalendar?: boolean;
  onPickerOpenChange?: (open: boolean) => void;
}

/**
 * ฟิลเตอร์วันที่ — ช่องช่วง · ปฏิทิน · ล้าง · ค้นหา (แถวเดียวตาม layout อ้างอิง)
 */
export function TransactionDateFilter({
  draftFrom,
  draftTo,
  onDraftChange,
  onSearch,
  onClear,
  compact = false,
}: TransactionDateFilterProps) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const t = useT("transactions");
  const locale = useLocale();

  const openPicker = () => setPickerOpen(true);

  return (
    <div className={`tx-date-filter ${compact ? "tx-date-filter--compact" : ""}`}>
      <span className="tx-date-filter__label">{t("filter.label")}</span>

      <div className="tx-date-filter__toolbar">
        <button type="button" onClick={openPicker} className="tx-date-field tx-date-field--grow">
          <span className="min-w-0 flex-1 truncate text-left text-sm tabular-nums">
            {formatTransactionDateRangeLabel(draftFrom, draftTo, locale)}
          </span>
        </button>

        <button
          type="button"
          onClick={openPicker}
          className="tx-date-field tx-date-field--icon"
          aria-label={t("filter.openCalendar")}
        >
          <Calendar className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
        </button>

        <button type="button" onClick={onClear} className="tx-date-filter__clear">
          {t("filter.clear")}
        </button>

        <button
          type="button"
          onClick={onSearch}
          className="tx-date-filter__search gold-tab gold-tab--compact !min-h-10 !h-10 shrink-0 border-0 px-4 text-sm font-extrabold"
        >
          {t("filter.search")}
        </button>
      </div>

      <TransactionDateRangeDialog
        open={pickerOpen}
        from={draftFrom}
        to={draftTo}
        onOpenChange={setPickerOpen}
        onConfirm={onDraftChange}
      />
    </div>
  );
}
