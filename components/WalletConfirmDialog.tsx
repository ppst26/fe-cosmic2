"use client";

import { useMemberDialog } from "@/app/hooks/useMemberDialog";
import { usePresence } from "@/lib/usePresence";
import React from "react";
import { ArrowDownLeft, ArrowUpRight, Landmark, X } from "lucide-react";
import { useT } from "@/lib/i18n/I18nProvider";
import { formatDepositTransferAmount } from "@/lib/format";

export type WalletConfirmKind = "deposit" | "withdraw";

export interface WalletConfirmDialogProps {
  kind: WalletConfirmKind;
  amount: number;
  open: boolean;
  loading?: boolean;
  channelLabel?: string;
  /** บัญชีปลายทางของการถอน */
  destination?: { bank: string; account: string };
  onClose: () => void;
  onConfirm: () => void;
}

/**
 * Dialog ยืนยันก่อนส่งคำขอฝาก/ถอน — ลอยทับ WalletModal ไม่ดัน layout
 */
export function WalletConfirmDialog({
  kind,
  amount,
  open,
  loading = false,
  channelLabel,
  destination,
  onClose,
  onConfirm,
}: WalletConfirmDialogProps) {
  const t = useT("wallet");
  const tc = useT("common");
  const panel = useMemberDialog(open, () => { if (!loading) onClose(); });
  const presence = usePresence(open);
  if (!presence.render) return null;

  const isDeposit = kind === "deposit";
  const title = isDeposit ? t("deposit.finalConfirm.title") : t("withdraw.confirm.title");
  const subtitle = isDeposit
    ? t("deposit.finalConfirm.description")
    : destination
      ? t("withdraw.confirm.description", destination)
      : "";

  return (
    <div
      data-presence={presence.state}
      className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-black/75 animate-fade-in select-none"
      role="presentation"
      onClick={() => {
        if (!loading) onClose();
      }}
    >
      <div
        ref={panel}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="wallet-confirm-title"
        aria-describedby="wallet-confirm-desc"
        className="m-dialog-panel relative w-full max-w-[360px] rounded-[24px] p-5 sm:p-6 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          disabled={loading}
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[var(--bg-surface-2)] hover:bg-[var(--surface-4)] text-zinc-400 hover:text-white flex items-center justify-center border-0 cursor-pointer transition-colors disabled:opacity-50"
          aria-label={tc("cancel")}
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center pb-3">
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-2 ${
              isDeposit ? "bg-emerald-500/20 text-emerald-300" : "bg-amber-500/20 text-amber-300"
            }`}
          >
            {isDeposit ? (
              <ArrowDownLeft className="w-7 h-7 stroke-[2.5]" />
            ) : (
              <ArrowUpRight className="w-7 h-7 stroke-[2.5]" />
            )}
          </div>
          <h3 id="wallet-confirm-title" className="text-lg font-black text-white">{title}</h3>
          <p id="wallet-confirm-desc" className="text-xs text-zinc-400 mt-0.5">{subtitle}</p>
        </div>

        <div className="my-3 p-3.5 rounded-2xl dialog-surface space-y-2.5 text-xs sm:text-[13px]">
          <div className="flex items-center justify-between text-zinc-400">
            <span>{isDeposit ? "ช่องทางฝาก" : "โอนเข้าบัญชี"}</span>
            <span className="font-bold text-white flex items-center gap-1">
              <Landmark className="w-3.5 h-3.5 text-emerald-400" />
              {isDeposit ? channelLabel : destination ? `${destination.bank} · ${destination.account}` : ""}
            </span>
          </div>
          <div className="h-px bg-white/[0.06]" />
          <div className="flex items-center justify-between text-zinc-400">
            <span>{isDeposit ? t("deposit.finalConfirm.amountLabel") : t("withdraw.confirm.amountLabel")}</span>
            <span className="font-black text-display-accent font-mono text-base">฿{formatDepositTransferAmount(amount)}</span>
          </div>
        </div>

        <p className="text-[10px] text-zinc-500 text-center leading-relaxed mb-3">
          {isDeposit
            ? "หลังยืนยัน ระบบจะตรวจสอบสลิปและเครดิตจะเข้าภายในเวลาที่กำหนด"
            : "หลังยืนยัน เงินจะโอนเข้าบัญชีที่ลงทะเบียน โปรดตรวจสอบยอดอีกครั้ง"}
        </p>

        <div className="modal-action-row !pt-1">
          <button
            type="button"
            disabled={loading}
            onClick={onClose}
            className="btn-gold-outline cursor-pointer transition-[transform,filter] active:scale-[0.98] disabled:opacity-50"
          >
            {tc("cancel")}
          </button>
          <button
            type="button"
            disabled={loading || amount <= 0}
            onClick={onConfirm}
            className="button-dark-purple cursor-pointer transition-[transform,filter] active:scale-[0.98] disabled:opacity-60"
          >
            {loading ? t("shared.submitting") : isDeposit ? t("deposit.finalConfirm.confirm") : t("withdraw.confirm.confirm")}
          </button>
        </div>
      </div>
    </div>
  );
}
