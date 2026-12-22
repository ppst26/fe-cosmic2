"use client";
import { useMemberDialog } from "@/app/hooks/useMemberDialog";

import React from "react";
import { CircleCheck } from "lucide-react";
import { usePresence } from "@/lib/usePresence";
import { useT } from "@/lib/i18n/I18nProvider";

interface PromotionClaimSuccessDialogProps {
  open: boolean;
  /** ข้อความจาก API หลังรับโปรสำเร็จ */
  message: string;
  onClose: () => void;
}

/**
 * แจ้งรับโปรสำเร็จ — เรียกจาก PromotionDetailPageContent หลัง POST claim สำเร็จ
 */
export function PromotionClaimSuccessDialog({ open, message, onClose }: PromotionClaimSuccessDialogProps) {
  const t = useT("promotions");
  const tc = useT("common");
  const panel = useMemberDialog(open && !!message, onClose);
  const presence = usePresence(open);
  if (!presence.render || !message) return null;

  return (
    <div
      data-presence={presence.state}
      className="fixed inset-0 z-[131] flex items-center justify-center bg-black/75 p-4 animate-fade-in select-none"
      role="presentation"
      onClick={onClose}
    >
      <div
        ref={panel}
        aria-modal="true"
        role="alertdialog"
        aria-labelledby="promo-claim-success-title"
        aria-describedby="promo-claim-success-desc"
        className="m-dialog-panel relative w-full max-w-[360px] rounded-[24px] p-5 text-center text-white shadow-[0_20px_50px_rgba(0,0,0,0.85)] animate-scale-up sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="mx-auto mb-3 grid h-16 w-16 place-items-center rounded-full"
          style={{
            background:
              "linear-gradient(135deg, var(--t-ga, var(--primary-start)), var(--t-gb, var(--primary-end)))",
          }}
        >
          <CircleCheck className="h-9 w-9 stroke-[2.5] text-[var(--surface-0,#09060e)]" aria-hidden="true" />
        </div>

        <h3 id="promo-claim-success-title" className="text-lg font-black text-white">
          {t("detail.claimSuccessTitle")}
        </h3>
        <p id="promo-claim-success-desc" className="mt-2 text-xs leading-relaxed text-zinc-400">
          {message}
        </p>

        <button
          type="button"
          onClick={onClose}
          className="button-dark-purple mt-5 min-h-11 w-full cursor-pointer text-sm font-semibold transition-[transform,filter] active:scale-[0.98]"
        >
          {tc("confirm")}
        </button>
      </div>
    </div>
  );
}
