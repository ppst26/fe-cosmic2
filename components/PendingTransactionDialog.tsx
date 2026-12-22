"use client";

import { usePresence } from "@/lib/usePresence";
import React, { useState } from "react";
import { useMemberDialog } from "@/app/hooks/useMemberDialog";
import Link, { useLocale } from "@/lib/i18n/navigation";
import { Check, Copy, X, Clock } from "lucide-react";
import type { PendingTransactionPayload } from "@/app/types/transaction";
import { useT } from "@/lib/i18n/I18nProvider";
import { formatTransactionDateTimeMedium } from "@/app/lib/transactionDateUtils";

interface PendingTransactionDialogProps {
  payload: PendingTransactionPayload | null;
  onClose: () => void;
}

export function PendingTransactionDialog({ payload, onClose }: PendingTransactionDialogProps) {
  const [copiedRef, setCopiedRef] = useState(false);
  const t = useT("wallet");
  const tTx = useT("transactions");
  const locale = useLocale();

  const [lastPayload, setLastPayload] = useState(payload);
  if (payload && lastPayload !== payload) setLastPayload(payload);
  const panel = useMemberDialog(!!payload, onClose);
  const presence = usePresence(Boolean(payload));
  const data = payload ?? lastPayload;
  if (!presence.render || !data) return null;

  const handleCopyRef = async () => {
    try {
      await navigator.clipboard.writeText(data.referenceCopyValue);
      setCopiedRef(true);
      window.setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      /* clipboard ไม่พร้อม */
    }
  };

  return (
    <div
      data-presence={presence.state}
      className="fixed inset-0 z-[140] flex items-center justify-center p-4 bg-black/80 animate-fade-in select-none"
      role="presentation"
      onClick={onClose}
    >
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pending-tx-title"
        aria-describedby="pending-tx-desc"
        className="m-dialog-panel relative w-full max-w-[400px] rounded-[24px] px-5 pb-5 pt-4 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 w-8 h-8 rounded-full bg-[var(--bg-surface-2)] hover:bg-[var(--surface-4)] text-zinc-400 hover:text-white flex items-center justify-center border-0 cursor-pointer transition-colors"
          aria-label={t("pending.close")}
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex flex-col items-center pt-2 text-center">
          {data.kind === "deposit" ? (
            <PendingDepositGraphic className="mb-3 h-24 w-24" />
          ) : (
            <PendingWithdrawGraphic className="mb-3 h-24 w-24" />
          )}

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-[11px] font-extrabold text-amber-300 mb-2">
            <Clock className="w-3.5 h-3.5" />
            {tTx("status.pending")}
          </div>

          <h2 id="pending-tx-title" className="text-lg sm:text-xl font-black text-white">
            {t(data.titleKey)}
          </h2>
          <p id="pending-tx-desc" className="mt-1 text-sm text-zinc-400 font-medium">
            {t(data.subtitleKey)}
          </p>
        </div>

        <p className="mt-6 text-center text-4xl font-black tracking-tight text-white sm:text-[2.75rem]">
          <span className="text-zinc-400">฿</span> {data.amountDisplay}
        </p>

        <hr className="my-5 border-white/[0.06]" />

        <dl className="space-y-3 text-sm">
          {data.rows.map((row) => {
            const isRef = row.labelKey === "pending.rows.reference";
            const value = row.valueKey
              ? t(row.valueKey)
              : row.dateTime
                ? formatTransactionDateTimeMedium(row.dateTime, locale)
                : row.value;
            return (
              <div key={row.labelKey} className="flex items-start justify-between gap-3">
                <dt className="shrink-0 text-zinc-500 font-medium">{t(row.labelKey)}</dt>
                <dd className="flex min-w-0 items-center justify-end gap-1.5 text-right font-bold text-zinc-200">
                  <span className="truncate">{value}</span>
                  {isRef && (
                    <button
                      type="button"
                      onClick={handleCopyRef}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--bg-surface-2)] text-zinc-300 hover:bg-[var(--surface-4)] hover:text-white border-0 cursor-pointer"
                      aria-label={t("pending.copyReference")}
                    >
                      {copiedRef ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
        {copiedRef && (
          <p className="mt-2 text-right text-xs text-emerald-400 font-semibold" role="status">
            {t("pending.referenceCopied")}
          </p>
        )}

        <button
          type="button"
          onClick={onClose}
          className="mt-6 flex h-12 w-full items-center justify-center rounded-xl button-dark-purple text-[15px] font-extrabold border-0 cursor-pointer active:scale-[0.98]"
        >
          {t("pending.done")}
        </button>

        <Link
          href={data.historyHref}
          onClick={onClose}
          className="mt-4 block text-center text-sm font-bold text-zinc-300 hover:text-white underline underline-offset-4 transition-colors"
        >
          {t("pending.viewHistory")}
        </Link>
      </div>
    </div>
  );
}

function PendingDepositGraphic({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
      <ellipse cx="48" cy="78" rx="28" ry="8" fill="#000" opacity="0.35" />
      <rect x="22" y="36" width="52" height="38" rx="10" fill="#f9c93c" stroke="#f9c93c" strokeWidth="1.5" />
      <rect x="22" y="42" width="52" height="8" rx="2" fill="#f0b92b" />
      <circle cx="48" cy="24" r="14" fill="#fde047" stroke="#ca8a04" strokeWidth="1.5" />
      <path d="M48 18v12M42 24h12" stroke="#92400e" strokeWidth="2" strokeLinecap="round" />
      <circle cx="68" cy="68" r="10" fill="#f0b92b" stroke="#fde047" strokeWidth="1.5" />
      <path d="M68 64v5l2 2" stroke="#fde047" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="68" cy="64" r="1.5" fill="#fde047" />
    </svg>
  );
}

function PendingWithdrawGraphic({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
      <ellipse cx="48" cy="78" rx="28" ry="8" fill="#000" opacity="0.35" />
      <path
        d="M28 38 48 28 68 38 V58 C68 68 48 76 48 76 C48 76 28 68 28 58 Z"
        fill="#f9c93c"
        stroke="#f9c93c"
        strokeWidth="1.5"
      />
      <path
        d="M58 48 H78 L74 44 M78 48 74 52"
        stroke="#f9c93c"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="68" cy="62" r="10" fill="#f0b92b" stroke="#fde047" strokeWidth="1.5" />
      <path d="M68 58v5l2 2" stroke="#fde047" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="68" cy="58" r="1.5" fill="#fde047" />
    </svg>
  );
}
