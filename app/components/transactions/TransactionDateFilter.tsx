"use client";

import React, { useState } from "react";
import { Calendar } from "lucide-react";
import { formatTransactionDateRangeLabel } from "@/app/lib/transactionDateUtils";
import { TransactionDateRangeDialog } from "./TransactionDateRangeDialog";

interface TransactionDateFilterProps {
  draftFrom: Date;
  draftTo: Date;
  onDraftChange: (from: Date, to: Date) => void;
  onSearch: () => void;
  onClear: () => void;
  compact?: boolean;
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

  const openPicker = () => setPickerOpen(true);

  return (
    <div className={`tx-date-filter ${compact ? "tx-date-filter--compact" : ""}`}>
      <span className="tx-date-filter__label">เลือกวันที่</span>

      <div className="tx-date-filter__toolbar">
        <button type="button" onClick={openPicker} className="tx-date-field tx-date-field--grow">
          <span className="min-w-0 flex-1 truncate text-left text-sm tabular-nums">
            {formatTransactionDateRangeLabel(draftFrom, draftTo)}
          </span>
        </button>

        <button
          type="button"
          onClick={openPicker}
          className="tx-date-field tx-date-field--icon"
          aria-label="เปิดปฏิทินเลือกวันที่"
        >
          <Calendar className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
        </button>

        <button type="button" onClick={onClear} className="tx-date-filter__clear">
          ล้าง
        </button>

        <button
          type="button"
          onClick={onSearch}
          className="tx-date-filter__search gold-tab gold-tab--compact !min-h-10 !h-10 shrink-0 border-0 px-4 text-sm font-extrabold"
        >
          ค้นหา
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
