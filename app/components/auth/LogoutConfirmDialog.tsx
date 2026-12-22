"use client";
import { useMemberDialog } from "@/app/hooks/useMemberDialog";

import React from "react";
import { LogOut } from "lucide-react";
import { usePresence } from "@/lib/usePresence";
import { useT } from "@/lib/i18n/I18nProvider";

interface LogoutConfirmDialogViewProps {
  open: boolean;
  loading?: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}

/**
 * Dialog ยืนยันออกจากระบบ — สไตล์เดียวกับ WalletConfirmDialog
 */
export function LogoutConfirmDialogView({
  open,
  loading = false,
  onOpenChange,
  onConfirm,
}: LogoutConfirmDialogViewProps) {
  const t = useT("auth");
  const panel = useMemberDialog(open, () => { if (!loading) onOpenChange(false); });
  const presence = usePresence(open);
  if (!presence.render) return null;

  const close = () => {
    if (!loading) onOpenChange(false);
  };

  return (
    <div
      data-presence={presence.state}
      className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-black/75 animate-fade-in select-none"
      role="presentation"
      onClick={close}
    >
      <div
        ref={panel}
        aria-modal="true"
        role="alertdialog"
        aria-labelledby="logout-confirm-title"
        aria-describedby="logout-confirm-desc"
        className="m-dialog-panel relative w-full max-w-[400px] rounded-[24px] p-5 sm:p-6 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center pb-3">
          <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/20 text-rose-300">
            <LogOut className="h-7 w-7 stroke-[2.5]" />
          </div>
          <h3 id="logout-confirm-title" className="text-lg font-black text-white">
            {t("logoutConfirm.title")}
          </h3>
          <p id="logout-confirm-desc" className="mt-0.5 text-xs text-zinc-400">
            {t("logoutConfirm.description")}
          </p>
        </div>

        <div className="modal-action-row !pt-3">
          <button
            type="button"
            disabled={loading}
            onClick={close}
            className="btn-gold-outline cursor-pointer transition-[transform,filter] active:scale-[0.98] disabled:opacity-50"
          >
            {t("logoutConfirm.stay")}
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={onConfirm}
            className="button-dark-purple cursor-pointer transition-[transform,filter] active:scale-[0.98] disabled:opacity-60"
          >
            {t("logout")}
          </button>
        </div>
      </div>
    </div>
  );
}
