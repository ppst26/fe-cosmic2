"use client";

import { useMemberDialog } from "@/app/hooks/useMemberDialog";
import { usePresence } from "@/lib/usePresence";
import React, { useMemo, useState } from "react";
import {
  getMonthOptionLabels,
  getWeekdayShortLabels,
  getCalendarMonthCells,
  isSameDay,
  startOfDay,
} from "@/app/lib/transactionDateUtils";
import { CloseIcon } from "../ui/Icons";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n/I18nProvider";
import { useLocale } from "@/lib/i18n/navigation";

interface TransactionDateRangeDialogProps {
  open: boolean;
  from: Date;
  to: Date;
  onOpenChange: (open: boolean) => void;
  onConfirm: (from: Date, to: Date) => void;
  /** inline = ฝังใน Wallet modal ให้ panel ขยายตาม (ไม่ fixed overlay) */
  presentation?: "dialog" | "inline";
  /** จำกัดวันที่เลือกได้ — วันนอกช่วงกดไม่ได้ (เช่น ประวัติโพยย้อนหลังไม่เกิน 30 วัน) */
  onClearSingleDate?: () => void;
  minDate?: Date;
  maxDate?: Date;
}

export function TransactionDateRangeDialog({
  open,
  from,
  to,
  onOpenChange,
  onConfirm,
  onClearSingleDate,
  presentation = "dialog",
  minDate,
  maxDate,
}: TransactionDateRangeDialogProps) {
  const [viewMonth, setViewMonth] = useState(() => startOfDay(from));
  const [rangeStart, setRangeStart] = useState<Date | null>(from);
  const [rangeEnd, setRangeEnd] = useState<Date | null>(to);
  const t = useT("transactions");
  const locale = useLocale();
  const monthLabels = useMemo(() => getMonthOptionLabels(locale), [locale]);
  const weekdayLabels = useMemo(() => getWeekdayShortLabels(locale), [locale]);

  const selection = open ? from.getTime() + ":" + to.getTime() : "";
  const [previous, setPrevious] = useState(selection);
  if (previous !== selection) {
    setPrevious(selection);
    if (open) {
      setViewMonth(startOfDay(from));
      setRangeStart(from);
      setRangeEnd(to);
    }
  }

  const cells = useMemo(() => getCalendarMonthCells(viewMonth), [viewMonth]);

  const isOutOfBounds = (day: Date) =>
    (minDate !== undefined && day.getTime() < startOfDay(minDate).getTime()) ||
    (maxDate !== undefined && day.getTime() > startOfDay(maxDate).getTime());

  const handleDayClick = (date: Date) => {
    const day = startOfDay(date);
    if (isOutOfBounds(day)) return;
    if (onClearSingleDate) {
      onConfirm(day, day);
      onOpenChange(false);
      return;
    }
    if (!rangeStart || (rangeStart && rangeEnd)) {
      setRangeStart(day);
      setRangeEnd(null);
      return;
    }
    if (day.getTime() < rangeStart.getTime()) {
      setRangeEnd(rangeStart);
      setRangeStart(day);
      return;
    }
    setRangeEnd(day);
  };

  const handleConfirm = () => {
    if (!rangeStart) return;
    const end = rangeEnd ?? rangeStart;
    onConfirm(rangeStart, end);
    onOpenChange(false);
  };

  const years = useMemo(() => {
    if (minDate || maxDate) {
      const first = (minDate ?? new Date()).getFullYear();
      const last = (maxDate ?? new Date()).getFullYear();
      return Array.from({ length: Math.max(1, last - first + 1) }, (_, i) => first + i);
    }
    const current = new Date().getFullYear();
    return Array.from({ length: 8 }, (_, i) => current - 3 + i);
  }, [minDate, maxDate]);

  const dialogRef = useMemberDialog(open && presentation === "dialog", () => onOpenChange(false));
  const presence = usePresence(open);
  if (!presence.render) return null;

  const panel = (
      <div
        className={cn(
          "tx-calendar-dialog m-dialog-panel relative p-4",
          presentation === "inline" ? "mt-3 w-full" : "z-[81] w-[min(92vw,360px)]",
        )}
        ref={dialogRef}
        aria-label={t("calendar.title")}
        role="dialog"
        aria-modal={presentation === "dialog"}
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="text-sm font-medium">{t("calendar.title")}</h2>
          <button
            type="button"
            className="tx-calendar-dialog__close"
            aria-label={t("calendar.close")}
            onClick={() => onOpenChange(false)}
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="mb-3 flex gap-2">
          <div className="min-w-0 flex-1">
            <Select
              value={String(viewMonth.getMonth())}
              onValueChange={(value) => {
                const month = Number(value);
                setViewMonth(new Date(viewMonth.getFullYear(), month, 1));
              }}
            >
              <SelectTrigger aria-label={t("calendar.title")}>
                <SelectValue>{monthLabels[viewMonth.getMonth()]}</SelectValue>
              </SelectTrigger>
              <SelectContent className="cosmic-select-content--calendar z-[130]">
                {monthLabels.map((label, index) => (
                  <SelectItem key={label} value={String(index)}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="w-[5.5rem] shrink-0">
            <Select
              value={String(viewMonth.getFullYear())}
              onValueChange={(value) => {
                const year = Number(value);
                setViewMonth(new Date(year, viewMonth.getMonth(), 1));
              }}
            >
              <SelectTrigger aria-label={t("calendar.title")}>
                <SelectValue>{viewMonth.getFullYear()}</SelectValue>
              </SelectTrigger>
              <SelectContent className="cosmic-select-content--calendar z-[130]">
                {years.map((year) => (
                  <SelectItem key={year} value={String(year)}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="tx-calendar-grid mb-1">
          {weekdayLabels.map((day) => (
            <span key={day} className="py-1 text-center text-xs font-medium">
              {day}
            </span>
          ))}
        </div>

        <div className="tx-calendar-grid">
          {cells.map(({ date, inMonth }) => {
            const day = startOfDay(date);
            const isStart = rangeStart && isSameDay(day, rangeStart);
            const isEnd = rangeEnd && isSameDay(day, rangeEnd);
            const inRange =
              rangeStart &&
              rangeEnd &&
              day.getTime() >= rangeStart.getTime() &&
              day.getTime() <= rangeEnd.getTime();

            return (
              <button
                key={day.toISOString()}
                type="button"
                aria-label={onClearSingleDate ? day.toLocaleDateString(locale, { dateStyle: "medium" }) : undefined}
                onClick={() => handleDayClick(day)}
                disabled={isOutOfBounds(day)}
                className={cn(
                  "tx-calendar-day disabled:cursor-not-allowed disabled:opacity-30",
                  !inMonth && "is-outside",
                  inRange && !isStart && !isEnd && "is-in-range",
                  (isStart || isEnd) && "is-range-start",
                )}
              >
                {day.getDate()}
              </button>
            );
          })}
        </div>

        {onClearSingleDate ? (
          <button type="button" className="tx-calendar-cancel mt-4 !min-h-11 w-full text-sm"
            onClick={() => { onClearSingleDate(); onOpenChange(false); }}>
            {locale === "en" ? "Clear search" : "ล้างการค้นหา"}
          </button>
        ) : <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="tx-calendar-cancel !min-h-11 w-full text-sm"
          >
            {t("calendar.cancel")}
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={!rangeStart}
            className="tx-calendar-confirm !min-h-11 w-full rounded-[var(--radius-panel)] text-sm font-semibold disabled:opacity-70"
          >
            {t("calendar.confirm")}
          </button>
        </div>}
      </div>
  );

  if (presentation === "inline") {
    return <div data-presence={presence.state}>{panel}</div>;
  }

  return (
    <div
      data-presence={presence.state}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="presentation"
    >
      <button
        type="button"
        className="cosmic-dialog-overlay animate-fade-in absolute inset-0"
        aria-label={t("calendar.close")}
        onClick={() => onOpenChange(false)}
      />
      {panel}
    </div>
  );
}
