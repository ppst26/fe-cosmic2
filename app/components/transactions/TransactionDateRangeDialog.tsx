"use client";

import { usePresence } from "@/lib/usePresence";
import React, { useEffect, useMemo, useState } from "react";
import {
  getMonthOptionLabels,
  getWeekdayShortLabels,
  getCalendarMonthCells,
  isSameDay,
  startOfDay,
} from "@/app/lib/transactionDateUtils";
import { CloseIcon } from "../ui/Icons";
import { COSMIC_BTN_GLASS_PILL, COSMIC_BTN_PRIMARY } from "../ui/cosmicButtonClasses";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n/I18nProvider";
import { useLocale } from "@/lib/i18n/navigation";

interface TransactionDateRangeDialogProps {
  open: boolean;
  from: Date;
  to: Date;
  onOpenChange: (open: boolean) => void;
  onConfirm: (from: Date, to: Date) => void;
}

export function TransactionDateRangeDialog({
  open,
  from,
  to,
  onOpenChange,
  onConfirm,
}: TransactionDateRangeDialogProps) {
  const [viewMonth, setViewMonth] = useState(() => startOfDay(from));
  const [rangeStart, setRangeStart] = useState<Date | null>(from);
  const [rangeEnd, setRangeEnd] = useState<Date | null>(to);
  const t = useT("transactions");
  const locale = useLocale();
  const monthLabels = useMemo(() => getMonthOptionLabels(locale), [locale]);
  const weekdayLabels = useMemo(() => getWeekdayShortLabels(locale), [locale]);

  useEffect(() => {
    if (!open) return;
    setViewMonth(startOfDay(from));
    setRangeStart(from);
    setRangeEnd(to);
  }, [open, from, to]);

  const cells = useMemo(() => getCalendarMonthCells(viewMonth), [viewMonth]);

  const handleDayClick = (date: Date) => {
    const day = startOfDay(date);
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
    const current = new Date().getFullYear();
    return Array.from({ length: 8 }, (_, i) => current - 3 + i);
  }, []);

  const presence = usePresence(open);
  if (!presence.render) return null;

  return (
    <div data-presence={presence.state} className="fixed inset-0 z-[80] flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <button
        type="button"
        className="cosmic-dialog-overlay animate-fade-in absolute inset-0"
        aria-label={t("calendar.close")}
        onClick={() => onOpenChange(false)}
      />
      <div className="tx-calendar-dialog m-dialog-panel relative z-[81] w-[min(92vw,360px)] p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="text-sm font-medium text-[var(--text-primary)]">{t("calendar.title")}</h2>
          <button
            type="button"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--icon-default)] hover:bg-white/[0.06]"
            aria-label={t("calendar.close")}
            onClick={() => onOpenChange(false)}
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="mb-3 flex gap-2">
          <select
            className="min-w-0 flex-1 rounded-[var(--radius-panel)] border border-[var(--border-subtle)]/60 bg-[var(--inner-card-fill)] px-2 py-2 text-sm text-[var(--text-primary)]"
            value={viewMonth.getMonth()}
            onChange={(event) => {
              const month = Number(event.target.value);
              setViewMonth(new Date(viewMonth.getFullYear(), month, 1));
            }}
          >
            {monthLabels.map((label, index) => (
              <option key={label} value={index}>{label}</option>
            ))}
          </select>
          <select
            className="w-24 rounded-[var(--radius-panel)] border border-[var(--border-subtle)]/60 bg-[var(--inner-card-fill)] px-2 py-2 text-sm text-[var(--text-primary)]"
            value={viewMonth.getFullYear()}
            onChange={(event) => {
              const year = Number(event.target.value);
              setViewMonth(new Date(year, viewMonth.getMonth(), 1));
            }}
          >
            {years.map((year) => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>

        <div className="tx-calendar-grid mb-1">
          {weekdayLabels.map((day) => (
            <span key={day} className="py-1 text-center text-xs font-medium text-[var(--text-muted)]">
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
                onClick={() => handleDayClick(day)}
                className={cn(
                  "tx-calendar-day",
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

        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className={`${COSMIC_BTN_GLASS_PILL} !min-h-11 w-full text-sm`}
          >
            {t("calendar.cancel")}
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={!rangeStart}
            className={`${COSMIC_BTN_PRIMARY} cosmic-cta-primary--sm !min-h-11 w-full text-sm disabled:opacity-70`}
          >
            {t("calendar.confirm")}
          </button>
        </div>
      </div>
    </div>
  );
}
