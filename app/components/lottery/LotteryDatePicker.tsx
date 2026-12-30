"use client";

import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { getWeekdayShortLabels } from "@/app/lib/transactionDateUtils";
import { formatDateOnly, parseDateOnly } from "@/lib/lottery/slipRange";
import { bangkokToday } from "@/lib/lottery/resultDates";
import { useLocale } from "@/lib/i18n/navigation";
import { cn } from "@/lib/utils";

type Props = {
  value?: string;
  label: string;
  iconOnly?: boolean;
  onSelect: (iso: string) => void;
} & ({ bounds: { min: string; max: string }; clear?: never } | { clear: () => void; bounds?: never });

export function LotteryDatePicker({ value, label, iconOnly, onSelect, bounds, clear }: Props) {
  const locale = useLocale();
  const en = locale === "en";
  const today = bangkokToday();
  const [open, setOpen] = useState(false);
  const selected = value ? parseDateOnly(value) ?? undefined : undefined;
  const todayDate = parseDateOnly(today) ?? new Date();
  const min = bounds ? parseDateOnly(bounds.min) ?? undefined : undefined;
  const max = bounds ? parseDateOnly(bounds.max) ?? undefined : undefined;
  const intl = locale === "th" ? "th-TH-u-ca-buddhist" : locale;
  const dateFormat = new Intl.DateTimeFormat(intl, {year:"numeric", month:"short", day:"numeric"});
  const heading = new Intl.DateTimeFormat(intl, {month:"long", year:"numeric"});
  const weekdays = locale === "th" ? ["อา","จ","อ","พ","พฤ","ศ","ส"] : getWeekdayShortLabels(locale);
  function select(iso: string) {
    onSelect(iso);
    setOpen(false);
  }
  return <Popover open={open} onOpenChange={setOpen}>
    <PopoverTrigger asChild>
      <button type="button" aria-label={iconOnly ? label : undefined} title={iconOnly ? label : undefined}
        className={iconOnly ? "lottery-date-trigger" : "flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-[var(--radius-control)] bg-[var(--bg-surface-2)] px-2 text-sm"}>
        <CalendarDays size={iconOnly ? 20 : 16} aria-hidden/>
        {!iconOnly && <span className="truncate">{label}</span>}
      </button>
    </PopoverTrigger>
    <PopoverContent aria-label={en ? "Choose date" : "เลือกวันที่"} align={bounds && !iconOnly ? "center" : "end"}
      className={cn("max-h-[min(90dvh,var(--radix-popover-content-available-height))] w-[280px] overflow-y-auto overscroll-contain p-3",bounds && "md:w-[clamp(280px,var(--radix-popover-trigger-width),717px)]")}>
      <Calendar
        mode="single"
        required
        today={todayDate}
        selected={selected}
        defaultMonth={selected ?? todayDate}
        startMonth={min}
        endMonth={max}
        disabled={[...(min ? [{ before: min }] : []), ...(max ? [{ after: max }] : [])]}
        showOutsideDays={false}
        onSelect={day => select(formatDateOnly(day))}
        formatters={{
          formatCaption: day => heading.format(day),
          formatWeekdayName: day => weekdays[day.getDay()],
        }}
        labels={{
          labelGrid: day => heading.format(day),
          labelDayButton: day => dateFormat.format(day),
          labelPrevious: () => en ? "Previous month" : "เดือนก่อนหน้า",
          labelNext: () => en ? "Next month" : "เดือนถัดไป",
        }}
      />
      <button type="button" className="mt-3 h-11 w-full rounded-[var(--radius-control)] bg-[var(--bg-surface-2)] text-sm font-bold disabled:opacity-50"
        disabled={!!bounds && value===bounds.max}
        onClick={()=>{if (bounds) select(bounds.max); else {clear(); setOpen(false);}}}>
        {bounds ? en ? "Today" : "วันนี้" : en ? "Clear search" : "ล้างการค้นหา"}
      </button>
    </PopoverContent>
  </Popover>;
}
