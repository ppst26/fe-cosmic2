"use client";

import React from "react";
import { Check } from "lucide-react";
import { OverlayPanel } from "@/app/components/hub/OverlayPanel";
import { LocaleFlag } from "./LocaleFlag";
import { LOCALES, LOCALE_LABELS, type Locale } from "@/lib/i18n/config";
import { useT } from "@/lib/i18n/I18nProvider";
import { useLocale, useSwitchLocale, usePathname } from "@/lib/i18n/navigation";
import { clearLayerParams } from "@/lib/overlayUrl";
import { cn } from "@/lib/utils";

interface LanguagePickerSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Sheet เลือกภาษา (ธง + ชื่อภาษาในภาษานั้น)
 * เลือกภาษาอื่น → ตั้ง cookie แล้วโหลดหน้าเดิมในภาษาใหม่ (ตัด ?layer=language ออก)
 */
export function LanguagePickerSheet({ isOpen, onClose }: LanguagePickerSheetProps) {
  const t = useT("common");
  const feature = usePathname() !== "/";
  const current = useLocale();
  const switchLocale = useSwitchLocale();

  const select = (code: Locale) => {
    if (code === current) {
      onClose();
      return;
    }
    const params = new URLSearchParams(window.location.search);
    clearLayerParams(params, "language");
    const qs = params.toString();
    switchLocale(code, `${window.location.pathname}${qs ? `?${qs}` : ""}`);
  };

  return (
    <OverlayPanel
      slideUp={feature}
      panelClassName={feature ? "h-[min(92dvh,640px)]" : undefined}
      open={isOpen}
      onClose={onClose}
      title={t("languagePicker.title")}
      description={t("languagePicker.description")}
      closeAriaLabel={t("languagePicker.close")}
    >
      <ul className={feature ? "grid grid-cols-1 gap-1.5" : "grid grid-cols-1 gap-2 sm:grid-cols-2"} role="list">
        {LOCALES.map((code) => {
          const selected = code === current;
          return (
            <li key={code}>
              <button
                type="button"
                lang={code}
                aria-pressed={selected}
                onClick={() => select(code)}
                className={cn(
                  "flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-2xl border-2 border-transparent bg-[var(--bg-surface)] px-3.5 py-2.5 text-left outline-none transition-colors hover:bg-[var(--bg-surface-2)] focus-visible:border-[var(--brand-violet-500)]",
                  feature && "min-h-0 h-[52px] py-1.5",
                  selected && "border-[var(--brand-violet-500)] bg-[var(--bg-surface-2)]",
                )}
              >
                <LocaleFlag locale={code} className="h-8 w-8" />
                <span className="min-w-0 flex-1 truncate text-base font-medium text-white">
                  {LOCALE_LABELS[code].native}
                </span>
                {selected ? (
                  <Check className="h-5 w-5 shrink-0 text-zinc-400" aria-hidden />
                ) : null}
              </button>
            </li>
          );
        })}
      </ul>
    </OverlayPanel>
  );
}
