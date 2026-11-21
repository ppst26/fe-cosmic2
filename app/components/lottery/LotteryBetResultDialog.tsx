"use client";

import React, { useEffect, useRef } from "react";
import { usePresence } from "@/lib/usePresence";
import { X } from "lucide-react";
import type { LotteryBetDialogState } from "@/app/hooks/useLotteryBetSubmit";
import { COSMIC_BTN_PRIMARY } from "../ui/cosmicButtonClasses";
import { responsiveSheetCloseButtonClass } from "../ui/responsiveSheetDialog";
import { useT } from "@/lib/i18n/I18nProvider";

interface LotteryBetResultDialogProps {
  state: LotteryBetDialogState | null;
  onClose: () => void;
}

/**
 * Dialog แจ้งส่งโพยไม่สำเร็จ — สำเร็จไปหน้าสรุปโพยแทน
 */
export function LotteryBetResultDialog({ state: stateProp, onClose }: LotteryBetResultDialogProps) {
  const t = useT("lottery");
  const lastState = useRef(stateProp);
  if (stateProp) lastState.current = stateProp;
  const state = stateProp ?? lastState.current;
  const presence = usePresence(Boolean(stateProp));

  useEffect(() => {
    if (!stateProp) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [stateProp, onClose]);

  if (!presence.render || !state) {
    return null;
  }

  return (
    <div
      data-presence={presence.state}
      className="cosmic-dialog-overlay animate-fade-in fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-3"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lottery-bet-result-title"
        aria-describedby="lottery-bet-result-desc"
        className="lottery-bet-result-dialog m-dialog-panel cosmic-modal-shell relative w-[min(calc(100vw-1.5rem),380px)] overflow-hidden px-5 pb-5 pt-4 text-[var(--text-primary)] shadow-[0_24px_56px_rgba(0,0,0,0.65),0_4px_16px_rgba(0,0,0,0.3)] outline-none"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className={responsiveSheetCloseButtonClass("absolute right-3 top-3")}
          aria-label={t("submit.close")}
          onClick={onClose}
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="flex flex-col items-center pt-2 text-center">
          <span
            className="lottery-bet-result-dialog__icon is-error flex h-14 w-14 items-center justify-center"
            aria-hidden="true"
          >
            <X className="h-6 w-6" />
          </span>
          <h2 id="lottery-bet-result-title" className="mt-3 text-lg font-semibold text-[var(--text-primary)]">
            {t("submit.failedTitle")}
          </h2>
          <p id="lottery-bet-result-desc" className="mt-1 text-sm text-[var(--text-secondary)]">
            {state.message}
          </p>
        </div>

        <button
          type="button"
          className={`${COSMIC_BTN_PRIMARY} mt-6 flex h-12 w-full items-center justify-center text-base`}
          onClick={onClose}
        >
          {t("submit.done")}
        </button>
      </div>
    </div>
  );
}
