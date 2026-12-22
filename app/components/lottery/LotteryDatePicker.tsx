"use client";

import { useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { getCalendarMonthCells, getWeekdayShortLabels } from "@/app/lib/transactionDateUtils";
import { formatDateOnly, parseDateOnly } from "@/lib/lottery/slipRange";
import { bangkokToday } from "@/lib/lottery/resultDates";
import { useLocale } from "@/lib/i18n/navigation";
import { cn } from "@/lib/utils";

type Props = {
  value?: string;
  label: string;
  onSelect: (iso: string) => void;
} & ({ bounds: { min: string; max: string }; clear?: never } | { clear: () => void; bounds?: never });

export function LotteryDatePicker({ value, label, onSelect, bounds, clear }: Props) {
  const locale = useLocale();
  const en = locale === "en";
  const today = bangkokToday();
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState(() => parseDateOnly(value || today) ?? new Date());
  const year = month.getFullYear();
  const index = month.getMonth();
  const previous = new Date(year, index - 1, 1);
  const next = new Date(year, index + 1, 1);
  const intl = locale === "th" ? "th-TH-u-ca-buddhist" : locale;
  const dateFormat = new Intl.DateTimeFormat(intl, {year:"numeric", month:"short", day:"numeric"});
  const heading = new Intl.DateTimeFormat(intl, {month:"long", year:"numeric"}).format(month);
  const weekdays = locale === "th" ? ["อา","จ","อ","พ","พฤ","ศ","ส"] : getWeekdayShortLabels(locale);
  const cells = getCalendarMonthCells(month);
  const weeks = Math.ceil((new Date(year,index,1).getDay() + new Date(year,index+1,0).getDate()) / 7);
  function select(iso: string) {
    onSelect(iso);
    setOpen(false);
  }
  return <Popover open={open} onOpenChange={nextOpen => {
    if (nextOpen) setMonth(parseDateOnly(value || today) ?? new Date());
    setOpen(nextOpen);
  }}>
    <PopoverTrigger asChild>
      <button type="button" className="flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-[var(--radius-control)] bg-[var(--bg-surface-2)] px-2 text-sm">
        <CalendarDays size={16} aria-hidden/><span className="truncate">{label}</span>
      </button>
    </PopoverTrigger>
    <PopoverContent aria-label={en ? "Choose date" : "เลือกวันที่"} align={bounds ? "center" : "end"}
      className={cn("max-h-[min(90dvh,var(--radix-popover-content-available-height))] w-[280px] overflow-y-auto overscroll-contain p-3",bounds && "md:w-[clamp(280px,var(--radix-popover-trigger-width),717px)]")}>
      <div className="mb-2 flex items-center justify-between">
        <button type="button" className="grid size-8 place-items-center rounded-full hover:bg-[var(--surface-hover)] disabled:opacity-40"
          aria-label={en ? "Previous month" : "เดือนก่อนหน้า"} disabled={!!bounds && formatDateOnly(new Date(year,index,0)) < bounds.min} onClick={()=>setMonth(previous)}>
          <ChevronLeft size={16}/>
        </button>
        <strong aria-live="polite" className="text-sm">{heading}</strong>
        <button type="button" className="grid size-8 place-items-center rounded-full hover:bg-[var(--surface-hover)] disabled:opacity-40"
          aria-label={en ? "Next month" : "เดือนถัดไป"} disabled={!!bounds && formatDateOnly(next) > bounds.max} onClick={()=>setMonth(next)}>
          <ChevronRight size={16}/>
        </button>
      </div>
      <div className="grid grid-cols-7 gap-y-1 text-center">
        {weekdays.map((day,i)=><span key={i} className="py-2 text-xs text-[var(--text-secondary)]">{day}</span>)}
        {cells.slice(0,weeks*7).map(({date,inMonth})=>{
          const iso = formatDateOnly(date);
          if (!inMonth) return <span key={iso} aria-hidden/>;
          return <button type="button" key={iso} aria-label={dateFormat.format(date)} aria-pressed={value===iso}
            aria-current={iso===today ? "date" : undefined} disabled={!!bounds && (iso<bounds.min || iso>bounds.max)}
            className="h-[33px] rounded-[var(--radius-control)] text-sm tabular-nums hover:bg-[var(--surface-hover)] aria-pressed:bg-[var(--surface-selected)] aria-pressed:font-bold disabled:opacity-35"
            onClick={()=>select(iso)}>{date.getDate()}</button>;
        })}
      </div>
      <button type="button" className="mt-3 h-11 w-full rounded-[var(--radius-control)] bg-[var(--bg-surface-2)] text-sm font-bold disabled:opacity-50"
        disabled={!!bounds && value===bounds.max}
        onClick={()=>{if (bounds) select(bounds.max); else {clear(); setOpen(false);}}}>
        {bounds ? en ? "Today" : "วันนี้" : en ? "Clear search" : "ล้างการค้นหา"}
      </button>
    </PopoverContent>
  </Popover>;
}
