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
            <li key={code} className="min-w-0">
              <button
                type="button"
                lang={code}
                aria-pressed={selected}
                onClick={() => select(code)}
                className={cn(
                  "language-option flex h-full min-h-14 w-full cursor-pointer items-center gap-2 rounded-2xl border-0 px-3 py-2.5 text-left transition-colors",
                  feature && "min-h-[52px] py-1.5",
                  selected ? "primary-badge" : "text-[var(--text-primary)]",
                )}
              >
                <LocaleFlag locale={code} className="h-8 w-8" />
                <span className="min-w-0 flex-1 text-sm font-semibold leading-snug [overflow-wrap:anywhere]">
                  {LOCALE_LABELS[code].native}
                </span>
                {selected ? (
                  <Check className="h-5 w-5 shrink-0" aria-hidden />
                ) : null}
              </button>
            </li>
          );
        })}
      </ul>
    </OverlayPanel>
  );
}
