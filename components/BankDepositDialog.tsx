"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Check, ChevronLeft, ChevronRight, CircleAlert, Copy, HandCoins, Headset, ImageUp, Landmark, Timer, X } from "lucide-react";
import { useLocale } from "@/lib/i18n/navigation";
import { useT } from "@/lib/i18n/I18nProvider";
import { useProfile } from "@/app/hooks/api/account";
import { useDepositBankAccount } from "@/app/hooks/api/money";
import { useMemberDialog } from "@/app/hooks/useMemberDialog";
import { ResourceGate } from "@/app/components/ui/ResourceGate";
import { formatDepositTransferAmount as money } from "@/lib/format";
import { maskedAccount, slipError, transferSeconds } from "@/lib/cashierLimits";
import { isMockMode } from "@/lib/api/mock";

const SupportChat = dynamic(() => import("./SupportChat").then(m => m.SupportChat));
const roundButton = "grid size-9 shrink-0 place-items-center rounded-full bg-[var(--cash-control)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-60";
const card = "wallet-surface-card space-y-3 dialog-surface";
const number = "grid size-6 place-items-center rounded-full bg-[var(--cash-control)] text-xs";
const logos = new Set("BAAC BAY BBL CIMBT GHB GSB KBANK KKP KTB LHFG SCB TCD TISCO TMN TTB UOBT".split(" "));

export function BankLogo({ code, size, label }: { code: string; size: number; label: string }) {
  return logos.has(code) ? <Image src={"/assets/bank-logo/" + code + ".webp"} alt={label} width={size} height={size}
    className="shrink-0 rounded-full object-cover" /> : <Landmark size={size} aria-label={label} />;
}

interface BankDepositProps {
  balance?: number;
  amount: number;
  busy: boolean;
  error: string | null;
  back: () => void;
  close: () => void;
  submit: (file: File) => Promise<void>;
}

export function BankDepositDialog({ balance, amount, busy, error, back, close, submit }: BankDepositProps) {
  const t = useT("wallet");
  const en = useLocale() === "en";
  const profile = useProfile();
  const destination = useDepositBankAccount();
  const [start] = useState(() => Date.now());
  const [remaining, setRemaining] = useState(() => transferSeconds(start, start));
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [chat, setChat] = useState(false);
  const panel = useMemberDialog(!chat, () => { if (!busy) close(); });
  useEffect(() => {
    const tick = () => setRemaining(transferSeconds(start, Date.now()));
    const id = window.setInterval(tick, 1000);
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [start]);
  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(id);
  }, [copied]);
  const time = [Math.floor(remaining / 60), remaining % 60].map(v => String(v).padStart(2,"0")).join(":");
  const expired = remaining === 0;
  const warning = expired ? (en ? "Time expired. Go back to start again." : "หมดเวลาทำรายการ กรุณาย้อนกลับเพื่อเริ่มใหม่") : message || error;
  const ready = file && !expired && !busy && destination.data && profile.data;
  return (
    <div data-presence="open" className="fixed inset-0 z-[110] flex items-end justify-center bg-black/80 sm:items-center sm:p-4">
      <div role="dialog" aria-modal="true" aria-labelledby="deposit-bank-title" ref={panel}
        className="m-dialog-panel cashier-panel m-sheet-up w-full max-w-[760px] max-h-[96dvh] overflow-y-auto overscroll-contain rounded-t-[var(--radius-panel)] p-4 sm:max-h-[94dvh] sm:rounded-[var(--radius-panel)] sm:p-7">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[var(--text-secondary)] opacity-40 sm:hidden" />
        <header className="mb-5 flex items-center gap-3">
          <button className={roundButton} disabled={busy} onClick={back} aria-label={t("deposit.confirm.back")}><ChevronLeft size={18}/></button>
          <div>
            <h2 id="deposit-bank-title" className="text-xl font-bold sm:text-2xl">{en ? "Bank" : "ธนาคาร"}</h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">{en ? "Balance" : "คงเหลือ"} <strong className="ml-1 text-base text-[var(--text-primary)]">฿ {balance == null ? "—" : money(balance)}</strong></p>
          </div>
          <button disabled={busy} onClick={close} aria-label={en ? "Close" : "ปิด"} className={roundButton + " ml-auto self-start"}><X size={17}/></button>
        </header>
        <div className="space-y-3">
          <div className="flex min-h-12 items-center gap-2 rounded-[var(--radius-control)] dialog-surface px-3 py-2 text-sm">
            <CircleAlert className="shrink-0 text-[var(--destructive)]" size={18}/>
            <ResourceGate resource={profile}>
              {user => <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
                {en ? "Transfer only from" : "โอนจากบัญชี"}
                <BankLogo code={user.bankId.toUpperCase()} size={20} label={user.bankLabel}/>
                <strong className="text-[var(--destructive)]">{maskedAccount(user.bankAccountNumber)}</strong>
                {!en && "เท่านั้น"}
              </div>}
            </ResourceGate>
            <span role="timer" className="ml-auto flex shrink-0 items-center gap-1 font-semibold tabular-nums"><Timer size={16}/>{time}</span>
          </div>
          <section className={card}>
            <h3 className="flex items-center gap-2 font-semibold"><span className={number}>1</span>{en ? "Transfer to account" : "โอนเงินเข้าบัญชี"}</h3>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
              <p className="flex items-baseline gap-1.5"><strong className="text-3xl font-black tabular-nums sm:text-4xl">{money(amount)}</strong><span className="text-sm font-semibold">THB</span></p>
              <p className="flex items-center gap-1 text-xs text-[var(--text-secondary)]"><HandCoins size={16}/>{en ? "Transfer the exact amount" : "กรุณาโอนยอดตามที่กำหนด"}</p>
            </div>
            <ResourceGate resource={destination} loadingLabel={t("deposit.bankAccountLoading")} errorTitle={t("deposit.bankAccountError")}>
              {bank => <div className="flex flex-wrap items-center gap-3">
                <BankLogo code={/กสิกร|kasikorn|kbank/i.test(bank.bankName) ? "KBANK" : ""} label="" size={40}/>
                <div className="min-w-0 flex-1 basis-36">
                  <p className="text-sm text-[var(--text-secondary)]">{bank.bankName}</p>
                  <p className="break-words text-sm font-semibold">{bank.accountName}</p>
                </div>
                <div className="ml-auto flex items-center gap-3">
                  <strong className="select-all font-bold tabular-nums">{isMockMode() ? bank.accountNumberCopy : bank.accountNumberDisplay}</strong>
                  <button aria-label={t("shared.copyAccountNumber")} title={t("shared.copyAccountNumber")}
                    className="grid size-10 place-items-center rounded-[var(--radius-control)] bg-[var(--cash-control)]"
                    onClick={async () => {
                      try { await navigator.clipboard.writeText(bank.accountNumberCopy); setCopied(true); }
                      catch { setMessage(en ? "Copy failed. Select the number to copy." : "คัดลอกไม่สำเร็จ กรุณาเลือกเลขบัญชีเพื่อคัดลอก"); }
                    }}>
                    {copied ? <Check size={19} className="text-[var(--success)]"/> : <Copy size={19}/>}
                  </button>
                </div>
              </div>}
            </ResourceGate>
          </section>
          <section className={card}>
            <h3 className="flex items-center gap-2 font-semibold"><span className={number}>2</span>{en ? "Upload slip" : "อัปโหลดสลิป"}</h3>
            <label className="flex min-h-14 cursor-pointer items-center gap-3 rounded-[var(--radius-control)] bg-[var(--cash-control)] px-3 py-2 focus-within:ring-2 focus-within:ring-[var(--focus-ring)]">
              <input className="sr-only" type="file" accept="image/*" disabled={busy || expired} onChange={e => {
                const next = e.target.files?.[0];
                if (!next) return;
                e.target.value = "";
                const reason = slipError(next);
                setFile(reason ? null : next);
                setMessage(reason === "size" ? (en ? "Maximum file size is 10 MB" : "รูปต้องไม่เกิน 10 MB")
                  : reason ? (en ? "Choose an image" : "กรุณาเลือกไฟล์รูปภาพ") : "");
              }}/>
              {file ? <Check size={18} className="shrink-0 text-[var(--success)]"/> : <ImageUp className="shrink-0" size={18}/>}
              <span className="min-w-0 flex-1"><strong className="block truncate text-sm">{file?.name ?? (en ? "Choose slip image" : "เลือกรูปสลิป")}</strong>
                <span className="block text-xs text-[var(--text-secondary)]">{file ? t("deposit.confirm.slipChange") : en ? "Slip must contain a QR code · Image up to 10 MB" : "สลิปต้องมี QR Code · รูปไม่เกิน 10MB"}</span>
              </span><ChevronRight size={18} className="shrink-0"/>
            </label>
          </section>
          {warning && <p role="alert" className="text-center text-sm text-[var(--warning)]">{warning}</p>}
          <div className="mx-auto w-full sm:w-1/2">
            <button disabled={!ready} onClick={() => {
              if (!transferSeconds(start, Date.now())) { setRemaining(0); return; }
              if (ready && file) void submit(file);
            }} className="button-dark-purple m-press min-h-11 w-full rounded-full text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50">
              {busy ? t("shared.submitting") : t("deposit.confirm.submit")}
            </button>
          </div>
          <footer className="flex items-center justify-center gap-3 text-sm font-medium text-[var(--text-secondary)]">
            <button disabled={busy} onClick={close}>{en ? "Cancel transaction" : "ยกเลิกรายการ"}</button>
            <span aria-hidden="true">·</span>
            <button className="flex items-center gap-1.5" disabled={busy} onClick={() => setChat(true)}><Headset size={16}/>{en ? "Customer service" : "ฝ่ายบริการลูกค้า"}</button>
          </footer>
        </div>
      </div>
      {chat && <SupportChat close={() => setChat(false)}/>}
    </div>
  );
}
