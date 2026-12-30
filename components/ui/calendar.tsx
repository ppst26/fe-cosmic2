"use client";

import * as React from "react";
import { DayPicker } from "react-day-picker";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const navButton =
  "inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent text-[var(--text-secondary)] hover:bg-white/10 hover:text-[var(--text-primary)] disabled:cursor-default disabled:opacity-35";

/**
 * shadcn/ui Calendar (react-day-picker) — สีตาม token ธีม
 * ส่ง locale ของ react-day-picker ผ่าน prop `locale` · ปรับหัวเดือนผ่าน `formatters`
 */
export function Calendar({ className, classNames, showOutsideDays = true, ...props }: React.ComponentProps<typeof DayPicker>) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-1", className)}
      classNames={{
        root: "mx-auto w-full max-w-[21rem]",
        months: "relative flex flex-col gap-4",
        month: "flex flex-col gap-3",
        month_caption: "flex h-9 items-center justify-center px-9",
        caption_label: "text-sm font-semibold text-[var(--text-primary)]",
        nav: "absolute inset-x-0 top-0 flex items-center justify-between",
        button_previous: navButton,
        button_next: navButton,
        month_grid: "shadcn-calendar-grid w-full table-fixed border-collapse",
        weekdays: "flex",
        weekday: "min-w-0 flex-1 pb-1 text-center text-xs font-semibold text-[var(--text-muted)]",
        week: "mt-1 flex w-full",
        day: "relative min-w-0 flex-1 p-0 text-center text-sm",
        day_button:
          "inline-flex h-9 w-full cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent font-medium text-[var(--text-primary)] transition-colors hover:bg-white/10 disabled:cursor-not-allowed",
        selected: "[&>button]:[background:var(--primary-gradient)] [&>button]:text-[var(--primary-text)] [&>button]:font-semibold",
        today: "[&>button]:underline [&>button]:underline-offset-4",
        outside: "opacity-40",
        disabled: "opacity-30",
        hidden: "invisible",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation, className: c }) =>
          orientation === "left" ? <ChevronLeft className={cn("h-4 w-4", c)} /> : <ChevronRight className={cn("h-4 w-4", c)} />,
      }}
      {...props}
    />
  );
}
