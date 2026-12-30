"use client";

import { useMemberDialog } from "@/app/hooks/useMemberDialog";
import { usePresence } from "@/lib/usePresence";
import { usePathname, useLocale } from "@/lib/i18n/navigation";
import React, { useState } from "react";
import { X, Ticket, Sparkles, CheckCircle2, AlertCircle, Copy } from "lucide-react";
import { useT } from "@/lib/i18n/I18nProvider";
import { useMemberWallet } from "@/app/hooks/api/memberWallet";
import { submitCoupon } from "@/lib/api/coupon";
import { COUPON_CODE_MAX_LENGTH, sanitizeCouponCode } from "@/lib/fieldInput";

export interface CouponModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CouponModal({ isOpen, onClose }: CouponModalProps) {
  const t = useT("common");
  const en = useLocale() === "en";
  const feature = usePathname() !== "/";
  const wallet = useMemberWallet();
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const panel = useMemberDialog(feature && isOpen, onClose);
  const presence = usePresence(isOpen);
  if (!presence.render) return null;

  const handleRedeem = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (status === "loading") return;
    const cleanCode = sanitizeCouponCode(code);
    if (!cleanCode) {
      setStatus("error");
      setMessage(t("coupon.codeRequired"));
      return;
    }

    const id = "coupon:" + cleanCode;
    const duplicate = en ? "This coupon has already been used." : "ใช้คูปองนี้ไปแล้ว";
    if (wallet.rewards.feature && wallet.rewards.data.events.some(row => row.id === id)) {
      setStatus("error");
      setMessage(duplicate);
      return;
    }
    setStatus("loading");
    setMessage("");
    const result = await submitCoupon(cleanCode);
    if (result.ok) {
      if (wallet.rewards.feature) {
        // Local mock codes only. The server owns redemption in live mode.
        const credits = cleanCode === "COSMIC100" ? 100 : cleanCode === "WELCOME50" ? 50 : 0;
        const gems = cleanCode === "FREEGEMS" ? 10 : 0;
        const saved = await wallet.rewards.update(state => ({
          ...state, credits: state.credits + credits, gems: state.gems + gems,
        }), "coupon", id);
        if (!saved) {
          setStatus("error");
          setMessage(en ? "Please sign in" : "กรุณาเข้าสู่ระบบ");
          return;
        }
        setStatus("success");
        setMessage(credits ? "+" + credits + (en ? " credits" : " เครดิต") : "+" + gems + (en ? " gems" : " เพชร"));
        return;
      }
      wallet.refresh();
      setStatus("success");
      setMessage(result.message);
      return;
    }
    setStatus("error");
    setMessage(result.error);
  };

  const handleReset = () => {
    setCode("");
    setStatus("idle");
    setMessage("");
  };

  return (
    <div data-presence={presence.state} className={feature ? "fixed inset-0 z-[120] flex items-end justify-center sm:items-center sm:p-4 animate-fade-in" : "fixed inset-0 z-[120] flex items-center justify-center p-4 select-none animate-fade-in"}>
      {/* 1. Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 transition-opacity"
        aria-hidden="true"
      />

      {/* 2. Modal Card (Black-Purple Theme) */}
      <div ref={panel} role={feature ? "dialog" : undefined} aria-label={feature ? t("coupon.title") : undefined} aria-modal={feature || undefined} className={feature ? "m-dialog-panel m-sheet-up relative z-10 max-h-[90dvh] min-h-[min(385px,90dvh)] w-full max-w-[440px] overflow-y-auto rounded-t-[var(--radius-panel)] p-4 sm:rounded-[var(--radius-panel)] sm:p-6" : "m-dialog-panel relative z-10 w-full max-w-[380px] rounded-[24px] border-0 p-5 sm:p-6 shadow-[-4px_20px_50px_rgba(0,0,0,0.85)] text-white"}>
        {feature && <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[var(--text-secondary)] opacity-40 sm:hidden"/>}
        {/* Header */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/[0.06]">
          <div className="flex items-center gap-2.5">
            <div className="icon-chip-accent w-8 h-8 rounded-xl">
              <Ticket className="w-4 h-4" />
            </div>
            <h2 className="text-lg font-black text-white tracking-wide">{t("coupon.title")}</h2>
          </div>

          <button
            type="button"
            onClick={() => {
              handleReset();
              onClose();
            }}
            aria-label={t("coupon.close")}
            className="w-8 h-8 rounded-full bg-[var(--bg-surface-2)] hover:bg-[var(--surface-4)] text-zinc-400 hover:text-white flex items-center justify-center transition-colors border-0 cursor-pointer active:scale-95"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Success View */}
        {status === "success" ? (
          <div className="py-4 text-center space-y-3.5 animate-scale-up">
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <p className="text-base font-extrabold text-white">{t("coupon.title")}</p>
              <div className="my-2 p-3 rounded-2xl bg-emerald-950/40 border border-emerald-500/30">
              <p className="text-xs text-emerald-300 font-medium px-2">{message}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                handleReset();
                onClose();
              }}
              className="w-full h-11 rounded-xl button-dark-purple font-extrabold text-sm cursor-pointer border-0 active:scale-95 transition-transform mt-2"
            >
              {t("confirm")}
            </button>
          </div>
        ) : (
          /* Form View */
          <form onSubmit={handleRedeem} className="space-y-4">
            {/* Input Box */}
            {feature && <p className="text-sm text-[var(--text-secondary)]">{t("coupon.description")}</p>}
            <div className="space-y-1.5">
              <label htmlFor="coupon-input" className="text-xs font-bold text-zinc-300">
                {t("coupon.codeLabel")}
              </label>
              <div className="relative">
                <input
                  id="coupon-input"
                  type="text"
                  value={code}
                  onChange={(e) => {
                    setCode(sanitizeCouponCode(e.target.value));
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder={t("coupon.codePlaceholder")}
                  maxLength={COUPON_CODE_MAX_LENGTH}
                  autoComplete="off"
                  autoFocus
                  className="w-full h-12 rounded-xl bg-[var(--member-control)] border-0 px-4 text-[15px] font-bold text-[var(--text-primary)] placeholder:text-[var(--member-secondary)] focus:bg-[var(--member-heading)] uppercase font-mono tracking-wider transition-all"
                />
                {code && (
                  <button
                    type="button"
                    onClick={() => setCode("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white p-1 text-xs border-0 bg-transparent cursor-pointer"
                  >
                    ล้าง
                  </button>
                )}
              </div>
            </div>

            {/* Error Message */}
            {status === "error" && (
              <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-medium flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{message}</span>
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={(!feature && !code.trim()) || status === "loading"}
                className="button-dark-purple flex h-12 w-full cursor-pointer items-center justify-center rounded-xl border-0 text-[15px] font-extrabold transition-all active:scale-98 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "loading" ? t("coupon.submitting") : feature ? (en ? "Redeem free credits" : "แลกเครดิตฟรี") : t("coupon.submit")}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
