"use client";
import { useMemberDialog } from "@/app/hooks/useMemberDialog";

import React from "react";
import { Gift } from "lucide-react";
import { usePresence } from "@/lib/usePresence";
import { useT } from "@/lib/i18n/I18nProvider";

interface PromotionClaimConfirmDialogProps {
  open: boolean;
  loading?: boolean;
  promotionTitle: string;
  onClose: () => void;
  onConfirm: () => void;
}

/**
 * ยืนยันก่อนรับโปรโมชั่น — เรียกจาก PromotionDetailPageContent
 */
export function PromotionClaimConfirmDialog({
  open,
  loading = false,
  promotionTitle,
  onClose,
  onConfirm,
}: PromotionClaimConfirmDialogProps) {
  const t = useT("promotions");
  const tc = useT("common");
  const panel = useMemberDialog(open, () => { if (!loading) onClose(); });
  const presence = usePresence(open);
  if (!presence.render) return null;

  const dismiss = () => {
    if (!loading) onClose();
  };

  return (
    <div
      data-presence={presence.state}
      className="fixed inset-0 z-[130] flex items-center justify-center bg-black/75 p-4 animate-fade-in select-none"
      role="presentation"
      onClick={dismiss}
    >
      <div
        ref={panel}
        aria-modal="true"
        role="alertdialog"
        aria-labelledby="promo-claim-confirm-title"
        aria-describedby="promo-claim-confirm-desc"
        className="m-dialog-panel relative w-full max-w-[360px] rounded-[24px] p-5 text-white sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pb-3 text-center">
          <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-[color-mix(in_srgb,var(--t-ps,var(--primary-start))_22%,transparent)] text-[var(--t-icon,var(--primary-start))]">
            <Gift className="h-7 w-7 stroke-[2.5]" />
          </div>
          <h3 id="promo-claim-confirm-title" className="text-lg font-black text-white">
            {t("detail.claimConfirmTitle")}
          </h3>
          <p id="promo-claim-confirm-desc" className="mt-1 text-xs leading-relaxed text-zinc-400">
            {t("detail.claimConfirmDesc", { title: promotionTitle })}
          </p>
        </div>

        <div className="modal-action-row !pt-3">
          <button
            type="button"
            disabled={loading}
            onClick={dismiss}
            className="btn-gold-outline cursor-pointer transition-[transform,filter] active:scale-[0.98] disabled:opacity-50"
          >
            {tc("cancel")}
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={onConfirm}
            className="button-dark-purple cursor-pointer transition-[transform,filter] active:scale-[0.98] disabled:opacity-60"
          >
            {loading ? t("detail.claimSubmitting") : t("detail.claimConfirmAction")}
          </button>
        </div>
      </div>
    </div>
  );
}
