"use client";

import { usePresence } from "@/lib/usePresence";
import React from "react";
import { ArrowDownLeft, ArrowUpRight, Landmark, X } from "lucide-react";

export type WalletConfirmKind = "deposit" | "withdraw";

export interface WalletConfirmDialogProps {
  kind: WalletConfirmKind;
  amount: number;
  open: boolean;
  loading?: boolean;
  channelLabel?: string;
  onClose: () => void;
  onConfirm: () => void;
}

function formatBaht(amount: number) {
  return amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/**
 * Dialog ยืนยันก่อนส่งคำขอฝาก/ถอน — ลอยทับ WalletModal ไม่ดัน layout
 */
export function WalletConfirmDialog({
  kind,
  amount,
  open,
  loading = false,
  channelLabel = "โอนธนาคาร",
  onClose,
  onConfirm,
}: WalletConfirmDialogProps) {
  const presence = usePresence(open);
  if (!presence.render) return null;

  const isDeposit = kind === "deposit";
  const title = isDeposit ? "ยืนยันส่งคำขอฝากเงิน" : "ยืนยันส่งคำขอถอนเงิน";
  const subtitle = isDeposit
    ? "ตรวจสอบยอดและช่องทางก่อนส่งคำขอ"
    : "ตรวจสอบยอดและบัญชีปลายทางก่อนส่งคำขอ";

  return (
    <div
      data-presence={presence.state}
      className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-black/75 backdrop-blur-[3px] animate-fade-in select-none"
      role="presentation"
      onClick={() => {
        if (!loading) onClose();
      }}
    >
      <div
        role="alertdialog"
        aria-labelledby="wallet-confirm-title"
        aria-describedby="wallet-confirm-desc"
        className="relative w-full max-w-[360px] rounded-[24px] bg-[#161616] p-5 sm:p-6 text-white shadow-[0_20px_50px_rgba(0,0,0,0.85)] animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          disabled={loading}
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#1e1e1e] hover:bg-[#282828] text-zinc-400 hover:text-white flex items-center justify-center border-0 cursor-pointer transition-colors disabled:opacity-50"
          aria-label="ปิด"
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

        <div className="my-3 p-3.5 rounded-2xl bg-[#0d0d0d] space-y-2.5 text-xs sm:text-[13px]">
          <div className="flex items-center justify-between text-zinc-400">
            <span>{isDeposit ? "ช่องทางฝาก" : "โอนเข้าบัญชี"}</span>
            <span className="font-bold text-white flex items-center gap-1">
              <Landmark className="w-3.5 h-3.5 text-emerald-400" />
              {isDeposit ? channelLabel : "กสิกรไทย · 090-0-00000-1"}
            </span>
          </div>
          <div className="h-px bg-white/[0.06]" />
          <div className="flex items-center justify-between text-zinc-400">
            <span>{isDeposit ? "ยอดที่แจ้งฝาก" : "ยอดที่ต้องการถอน"}</span>
            <span className="font-black text-purple-300 font-mono text-base">฿{formatBaht(amount)}</span>
          </div>
        </div>

        <p className="text-[10px] text-zinc-500 text-center leading-relaxed mb-3">
          {isDeposit
            ? "หลังยืนยัน ระบบจะตรวจสอบสลิปและเครดิตจะเข้าภายในเวลาที่กำหนด"
            : "หลังยืนยัน เงินจะโอนเข้าบัญชีที่ลงทะเบียน โปรดตรวจสอบยอดอีกครั้ง"}
        </p>

        <div className="pt-1 flex items-center gap-2.5">
          <button
            type="button"
            disabled={loading}
            onClick={onClose}
            className="flex-1 h-11 rounded-xl bg-[#1e1e1e] hover:bg-[#282828] text-zinc-300 font-extrabold text-sm border-0 cursor-pointer transition-colors disabled:opacity-50"
          >
            ยกเลิก
          </button>
          <button
            type="button"
            disabled={loading || amount <= 0}
            onClick={onConfirm}
            className="flex-1 h-11 rounded-xl button-dark-purple font-extrabold text-sm border-0 cursor-pointer active:scale-95 transition-transform disabled:opacity-60"
          >
            {loading ? "กำลังส่ง..." : "ยืนยัน"}
          </button>
        </div>
      </div>
    </div>
  );
}
