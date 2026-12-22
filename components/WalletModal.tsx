"use client";

import { useMemberWallet } from "@/app/hooks/api/memberWallet";


import { validBankDeposit, maskedAccount } from "@/lib/cashierLimits";
import { usePresence } from "@/lib/usePresence";
import { useLocale } from "@/lib/i18n/navigation";
import { useDeposit } from "@/context/DepositContext";
import { MemberCashier } from "./MemberCashier";
import { BankDepositDialog } from "./BankDepositDialog";
import { useProfile } from "@/app/hooks/api/account";
import React, { useState } from "react";
import {
  X,
  ChevronLeft,
  Landmark,
  QrCode,
  Smartphone,
  Bell,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";
import { useAuth } from "@/app/components/auth/AuthProvider";
import { usePendingTransaction } from "@/context/PendingTransactionContext";
import { useRouter } from "@/lib/i18n/navigation";
import { useT } from "@/lib/i18n/I18nProvider";
import { ResourceGate } from "@/app/components/ui/ResourceGate";
import { WalletMyPromotions } from "@/app/components/promotions/WalletMyPromotions";
import { MONEY_AMOUNT_MAX_DIGITS, sanitizeMoneyAmount } from "@/lib/fieldInput";
import {
  formatDepositAmount,
  formatWithdrawAmount,
  formatWithdrawMoney,
} from "@/lib/format";
import { submitDeposit } from "@/lib/api/deposit";
import { submitWithdraw } from "@/lib/api/withdraw";
import {
  useDepositMethods,
  useDepositQuickAmounts,
  useWithdrawAccount,
  useWithdrawBalance,
  useWithdrawQuickAmounts,
} from "@/app/hooks/api/money";
import { WalletConfirmDialog, type WalletConfirmKind } from "@/components/WalletConfirmDialog";
import { TransactionsPageContent } from "@/app/components/transactions/TransactionsPageContent";
import type { TransactionKind } from "@/app/types/transaction";
import type { DepositMethodId } from "@/app/types/wallet";
import { cn } from "@/lib/utils";

/** ช่องยอดเงิน — พื้นโปร่ง ขอบเทา (ฝาก/ถอน) */
const WALLET_AMOUNT_FIELD_CLASS =
  "border border-[var(--border-default)] bg-transparent focus-within:border-[var(--t-active,var(--primary-start))]";

/** ปุ่มยอดด่วน — outline · แท็บที่เลือกเน้นขอบธีม */
function walletQuickAmountBtnClass(active: boolean): string {
  return active
    ? "border-2 border-[var(--t-active,var(--primary-start))] bg-transparent text-[var(--text-primary)]"
    : "border border-[var(--border-default)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]";
}

export interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: "deposit-withdraw" | "promo" | "history";
  initialSubTab?: "deposit" | "withdraw";
  initialHistorySubTab?: "deposit-history" | "withdraw-history";
  onDepositCompleted?: (amount: number) => void;
  onWithdrawCompleted?: (amount: number) => void;
}

const METHOD_ICON: Record<DepositMethodId, { Icon: typeof Landmark; color: string }> = {
  bank: { Icon: Landmark, color: "text-emerald-400" },
  gateway: { Icon: QrCode, color: "text-blue-400" },
  truemoney: { Icon: Smartphone, color: "text-amber-400" },
};

export function WalletModal({
  isOpen,
  onClose,
  initialTab = "deposit-withdraw",
  initialSubTab = "withdraw",
  initialHistorySubTab = "deposit-history",
  onDepositCompleted,
  onWithdrawCompleted,
}: WalletModalProps) {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const t = useT("wallet");
  const { showPendingDeposit, showPendingWithdraw } = usePendingTransaction();
  const [confirmKind, setConfirmKind] = useState<WalletConfirmKind | null>(null);

  // โหลดตั้งแต่ mount (WalletModal ถูก mount ไว้ใน DepositProvider) — useApi { auth: true } ไม่ยิงถ้ายังไม่ login
  const depositMethods = useDepositMethods();
  const depositQuick = useDepositQuickAmounts();
  const profile = useProfile();
  const withdrawQuick = useWithdrawQuickAmounts();
  const withdrawAccount = useWithdrawAccount();
  const withdrawBalance = useWithdrawBalance();
  const wallet = useMemberWallet();
  const { history } = wallet;
  const en = useLocale() === "en";
  const feature = isAuthenticated;
  const { openDeposit, openWithdraw } = useDeposit();
  const [bankSelected, setBankSelected] = useState(false);
  const cashierTitle = en ? "Cashier" : "แคชเชียร์";

  // Top level tabs: "deposit-withdraw" | "promo" | "history"
  const [activeMainTab, setActiveMainTab] = useState<"deposit-withdraw" | "promo" | "history">(initialTab);

  // Sub-tabs for deposit-withdraw: "deposit" | "withdraw"
  const [activeActionTab, setActiveActionTab] = useState<"deposit" | "withdraw">(initialSubTab);

  const [historyKind, setHistoryKind] = useState<TransactionKind>(
    initialHistorySubTab === "withdraw-history" ? "withdraw" : "deposit",
  );
  /** เปิดปฏิทินในแท็บประวัติ — ปล่อย panel ขยาย ไม่ scroll ภายใน */
  const [historyDatePickerOpen, setHistoryDatePickerOpen] = useState(false);

  // Deposit: ช่องทาง · ยอด (ตัวเลขล้วน) · ชื่อไฟล์สลิป
  const defaultDepositAmount = feature ? 0 : depositQuick.data?.defaultAmount ?? 0;
  const [depositChannel, setDepositChannel] = useState<DepositMethodId>("bank");
  const [depositAmount, setDepositAmount] = useState(defaultDepositAmount);
  const [depositInput, setDepositInput] = useState(defaultDepositAmount ? String(defaultDepositAmount) : "");
  /** ยอดเริ่มต้นมาถึงหลัง mount — ตั้งค่าฟอร์มครั้งเดียวต่อค่า (เหมือน glass) */
  const [seededDeposit, setSeededDeposit] = useState(defaultDepositAmount);
  if (seededDeposit !== defaultDepositAmount) {
    setSeededDeposit(defaultDepositAmount);
    setDepositAmount(defaultDepositAmount);
    setDepositInput(String(defaultDepositAmount));
  }

  // Deposit Steps: 1 (ช่องทาง + ยอด) -> 2 (ยืนยัน + แนบสลิป)
  const [depositStep, setDepositStep] = useState<1 | 2>(1);
  const [isSubmittingDeposit, setIsSubmittingDeposit] = useState(false);
  const [depositMessage, setDepositMessage] = useState<string | null>(null);

  // Withdraw
  /** ยังโหลดยอดถอนได้ไม่เสร็จ = 0 → ปุ่มยืนยันกดไม่ได้ */
  const available = wallet.available(withdrawBalance.data);
  const defaultWithdrawAmount = feature ? 0 : withdrawQuick.data?.defaultAmount ?? 0;
  const [withdrawAmount, setWithdrawAmount] = useState(defaultWithdrawAmount);
  const [withdrawInput, setWithdrawInput] = useState(defaultWithdrawAmount ? String(defaultWithdrawAmount) : "");
  const [seededWithdraw, setSeededWithdraw] = useState(defaultWithdrawAmount);
  if (seededWithdraw !== defaultWithdrawAmount) {
    setSeededWithdraw(defaultWithdrawAmount);
    setWithdrawAmount(defaultWithdrawAmount);
    setWithdrawInput(String(defaultWithdrawAmount));
  }
  const [isSubmittingWithdraw, setIsSubmittingWithdraw] = useState(false);
  const [withdrawMessage, setWithdrawMessage] = useState<string | null>(null);

  const resetForms = () => {
    setDepositStep(1);
    setDepositAmount(defaultDepositAmount);
    setDepositInput(defaultDepositAmount ? String(defaultDepositAmount) : "");
    setIsSubmittingDeposit(false);
    setDepositMessage(null);
    setWithdrawAmount(defaultWithdrawAmount);
    setWithdrawInput(defaultWithdrawAmount ? String(defaultWithdrawAmount) : "");
    setIsSubmittingWithdraw(false);
    setWithdrawMessage(null);
    setConfirmKind(null);
  };

  const request = [isOpen, initialTab, initialSubTab, initialHistorySubTab].join(":");
  const [lastRequest, setLastRequest] = useState<string | null>(null);
  if (request !== lastRequest) {
    setLastRequest(request);
    if (isOpen) {
      setBankSelected(false);
      setActiveMainTab(initialTab);
      setActiveActionTab(initialSubTab);
      setHistoryKind(initialHistorySubTab === "withdraw-history" ? "withdraw" : "deposit");
      setDepositStep(1);
      setConfirmKind(null);
    } else {
      resetForms();
      setHistoryDatePickerOpen(false);
    }
  }

  const validAmount = feature ? validBankDeposit(depositAmount) : depositAmount > 0;
  const canConfirmWithdraw = withdrawAmount > 0 && withdrawAmount <= available;
  const amounts = [100, 300, 500, 1000, 5000, 10000];
  const depositQuickAmounts = feature ? amounts : depositQuick.data?.amounts ?? [];
  const withdrawQuickAmounts = feature ? amounts : withdrawQuick.data?.amounts ?? [];

  const applyWithdrawAmount = (value: number) => {
    const capped = Math.min(Math.max(0, value), available);
    setWithdrawAmount(capped);
    setWithdrawInput(capped > 0 ? String(capped) : "");
  };

  const handleDepositInput = (raw: string) => {
    const digits = sanitizeMoneyAmount(raw);
    setDepositInput(digits);
    setDepositAmount(digits ? Number.parseInt(digits, 10) : 0);
  };

  const handleWithdrawInput = (raw: string) => {
    const digits = sanitizeMoneyAmount(raw);
    setWithdrawInput(digits);
    applyWithdrawAmount(digits ? Number.parseInt(digits, 10) : 0);
  };

  const presence = usePresence(isOpen);
  if (!presence.render || (feature && !isOpen)) return null;

  const requestWithdrawConfirm = () => {
    if (!canConfirmWithdraw) return;
    setConfirmKind("withdraw");
  };

  const handleConfirmDeposit = async (file: File) => {
    const amount = depositAmount;
    if (!validAmount || isSubmittingDeposit) return;
    setIsSubmittingDeposit(true);
    setDepositMessage(null);
    const result = await submitDeposit({ amount, methodId: depositChannel, slip: file });
    setIsSubmittingDeposit(false);
    setConfirmKind(null);
    if (!result.ok) {
      setDepositMessage(result.error);
      return;
    }
    wallet.refresh();
    resetForms();
    const record = history.record("deposit", amount);
    onDepositCompleted?.(amount);
    onClose();
    showPendingDeposit(amount, record);
  };

  const handleConfirmWithdraw = async () => {
    const amount = withdrawAmount;
    if (amount <= 0 || amount > available) return;
    setIsSubmittingWithdraw(true);
    setWithdrawMessage(null);
    const result = await submitWithdraw({ amount });
    setIsSubmittingWithdraw(false);
    setConfirmKind(null);
    if (!result.ok) {
      setWithdrawMessage(result.error);
      return;
    }
    wallet.refresh();
    withdrawBalance.refresh();
    resetForms();
    const record = history.record("withdraw", amount);
    onWithdrawCompleted?.(amount);
    onClose();
    showPendingWithdraw(amount, record);
  };

  if (isOpen && activeMainTab === "deposit-withdraw" && activeActionTab === "deposit" && depositStep === 2) {
    return <BankDepositDialog balance={wallet.data?.amount} amount={depositAmount}
      busy={isSubmittingDeposit} error={depositMessage} submit={handleConfirmDeposit} close={onClose}
      back={() => { setDepositStep(1); setDepositMessage(null); }} />;
  }

  return (
    <>
    {feature && activeMainTab !== "promo" ? (
      <MemberCashier active={activeMainTab === "history" ? "history" : activeActionTab}
        select={id => {
          setBankSelected(false);
          if (id === "history") {
            setHistoryKind(activeActionTab);
            setActiveMainTab("history");
          } else {
            setActiveActionTab(id);
            setActiveMainTab("deposit-withdraw");
            if (id !== initialSubTab) (id === "deposit" ? openDeposit : openWithdraw)();
          }
        }}
        historyKind={historyKind === "withdraw" ? "withdraw" : "deposit"} setHistory={setHistoryKind}
        bank={bankSelected} setBank={selected => {setBankSelected(selected); setDepositChannel("bank");}}
        amount={bankSelected ? depositInput : withdrawInput} change={bankSelected ? handleDepositInput : handleWithdrawInput}
        all={() => applyWithdrawAmount(available)} balance={wallet.data?.amount}
        valid={bankSelected ? validAmount : canConfirmWithdraw} suspended={confirmKind !== null}
        next={() => { if (bankSelected) { setDepositMessage(null); setDepositStep(2); } else requestWithdrawConfirm(); }}
        close={onClose} error={bankSelected ? depositMessage : withdrawMessage} />
    ) : (
    <div data-presence={presence.state} className={cn("fixed inset-0 z-[110] flex justify-center select-none animate-fade-in", feature ? "items-end sm:items-center sm:p-4" : "items-center p-3 sm:p-4")}>
      {/* 1. Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 transition-opacity"
        aria-hidden="true"
      />

      {/* 2. Modal Container (Black-Purple Theme & Thrill Borderless Aesthetic) */}
      <div
        role={feature ? "dialog" : undefined}
        aria-modal={feature || undefined}
        aria-label={feature ? (bankSelected ? (en ? "Bank" : "ธนาคาร") : cashierTitle) : undefined}
        className={cn(
          "m-dialog-panel wallet-modal-panel relative z-10 flex w-full max-w-[440px] flex-col border-0 rounded-[26px] shadow-[0_20px_60px_rgba(0,0,0,0.85)] sm:rounded-[30px]",
          feature && "max-sm:rounded-b-none",
          historyDatePickerOpen
            ? "max-h-none overflow-visible"
            : "max-h-[92vh] overflow-y-auto",
        )}
      >
        {feature && activeMainTab !== "promo" ? (
            <>
              <header className="mb-4 flex items-center justify-between gap-3">
                {bankSelected && <button aria-label={en ? "Back" : "ย้อนกลับ"} onClick={() => setBankSelected(false)}><ChevronLeft/></button>}
                <h2 className="text-lg font-bold">{bankSelected ? (en ? "Bank" : "ธนาคาร") : cashierTitle}</h2>
                <span className="ml-auto text-sm">{en ? "Balance" : "คงเหลือ"} ฿ {wallet.data ? (wallet.data.amount).toFixed(2) : "—"}</span>
                <button aria-label={en ? "Close cashier" : "ปิดแคชเชียร์"} onClick={onClose}><X/></button>
              </header>
              {!bankSelected && <div role="tablist" aria-label={cashierTitle} className="mb-4 grid grid-cols-3 gap-1 rounded-[var(--radius-control)] bg-[var(--bg-input)] p-1">
                {(["deposit", "withdraw", "history"] as const).map((id, i) => {
                  const selected = activeMainTab === "history" ? id === "history" : activeActionTab === id;
                  return <button key={id} role="tab" aria-selected={selected}
                    className="rounded-[var(--radius-control)] py-2 text-sm font-semibold text-[var(--tab-text-muted)] aria-selected:bg-[var(--tab-active-bg)] aria-selected:text-[var(--text-primary)]"
                    onClick={() => {
                      if (selected) return;
                      if (id === "history") {
                        setHistoryKind(activeActionTab);
                        setActiveMainTab("history");
                      } else {
                        setActiveMainTab("deposit-withdraw");
                        setActiveActionTab(id);
                        if (id !== initialSubTab) (id === "deposit" ? openDeposit : openWithdraw)();
                      }
                    }}>{(en ? ["Deposit", "Withdraw", "History"] : ["ฝากเงิน", "ถอนเงิน", "ประวัติ"])[i]}</button>;
                })}
              </div>}
            </>
          ) : (
          /* Standard Header & Tabs                                    */
          /* ========================================================= */
          <>
            {/* Grabber Bar + ปุ่มปิด — แถวเดียวกัน ไม่ลอยทับแท็บ */}
            <div className="mb-2 flex items-center justify-between">
              <span className="h-8 w-8" aria-hidden="true" />
              <div className="h-1 w-10 rounded-full bg-white/20" />
              <button
                type="button"
                onClick={onClose}
                aria-label={activeActionTab === "withdraw" ? t("withdraw.close") : t("deposit.close")}
                className="m-press flex h-8 w-8 items-center justify-center rounded-full border-0 bg-[var(--bg-surface-2)] text-zinc-300 transition-colors hover:bg-[var(--surface-4)] hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5 stroke-[2.2]" />
              </button>
            </div>

            {/* Top 3 Segmented Tabs: [ฝาก/ถอน]  [โปรโมชั่น]  [ประวัติ] — พื้นทองเลื่อนตามแท็บ */}
            <div
              className="wallet-main-tabs m-tab-slider mb-3 border-0 bg-[var(--bg-nav)]"
              style={{
                ["--tabs" as string]: 3,
                ["--tab-index" as string]: ["deposit-withdraw", "promo", "history"].indexOf(activeMainTab),
              }}
            >
              <span aria-hidden="true" className="m-tab-slider__thumb gold-tab gold-tab--cta" />
              <button
                type="button"
                onClick={() => {
                  setActiveMainTab("deposit-withdraw");
                  setDepositStep(1);
                }}
                className={`m-tab-slider__item m-press text-center text-xs font-semibold cursor-pointer border-0 transition-colors sm:text-[13px] ${
                  activeMainTab === "deposit-withdraw"
                    ? "text-[var(--cta-gold-fg)]"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                ฝาก/ถอน
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveMainTab("promo");
                  setDepositStep(1);
                }}
                className={`m-tab-slider__item m-press text-center text-xs font-semibold cursor-pointer border-0 transition-colors sm:text-[13px] ${
                  activeMainTab === "promo"
                    ? "text-[var(--cta-gold-fg)]"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                โปรโมชั่น
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveMainTab("history");
                  setDepositStep(1);
                }}
                className={`m-tab-slider__item m-press text-center text-xs font-semibold cursor-pointer border-0 transition-colors sm:text-[13px] ${
                  activeMainTab === "history"
                    ? "text-[var(--cta-gold-fg)]"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                ประวัติ
              </button>
            </div>
          </>
        )}

        {/* ========================================================= */}
        {/* TAB 1: ฝาก / ถอน (Deposit & Withdraw)                     */}
        {/* ========================================================= */}
        {activeMainTab === "deposit-withdraw" && (
          <div key="tab-dw" className="wallet-modal-stack m-fade-up flex-1">
            {/* ซ่อนแถบ Sub-tabs ถ้าอยู่ใน Step 2 ของฝาก */}
            {!feature && !(activeActionTab === "deposit" && depositStep === 2) && (
              <div
                className="wallet-sub-tabs m-line-slider relative grid grid-cols-2 border-b border-white/[0.08]"
                style={{
                  ["--tabs" as string]: 2,
                  ["--tab-index" as string]: activeActionTab === "deposit" ? 0 : 1,
                }}
              >
                <span aria-hidden="true" className="m-line-slider__thumb bg-[var(--t-active,var(--primary-start))]" />
                <button
                  type="button"
                  onClick={() => {
                    setActiveActionTab("deposit");
                    setDepositStep(1);
                  }}
                  className={`flex-1 py-2.5 text-center text-sm sm:text-base font-semibold transition-colors cursor-pointer border-0 relative ${
                    activeActionTab === "deposit"
                      ? "text-white"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  ฝาก
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveActionTab("withdraw");
                    setDepositStep(1);
                  }}
                  className={`flex-1 py-2.5 text-center text-sm sm:text-base font-semibold transition-colors cursor-pointer border-0 relative ${
                    activeActionTab === "withdraw"
                      ? "text-white"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  ถอน
                </button>
              </div>
            )}

            {/* ----------------------------------------------------- */}
            {/* 1.1 โหมด "ถอน" - แสดงแบบฟอร์มถอนเงินทันทีในขั้นตอนแรก     */}
            {/* ----------------------------------------------------- */}
            {activeActionTab === "withdraw" && (
              <div className="wallet-modal-stack animate-fade-in">
                {/* 1. การ์ดบัญชีปลายทางของผู้ใช้ (โอนเข้าบัญชีของคุณ) */}
                <ResourceGate
                  resource={withdrawAccount}
                  loadingLabel={t("withdraw.accountLoading")}
                  errorTitle={t("withdraw.accountError")}
                >
                  {(bank) => (
                    <div className="rounded-[20px] surface p-3.5 flex items-center justify-between border border-white/[0.04] shadow-sm">
                      <div className="flex items-center gap-3 min-w-0">
                        {/* Bank Logo Emblem */}
                        <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center p-1 shadow-sm shrink-0">
                          <div className="w-full h-full rounded-full bg-[#12803b] flex items-center justify-center text-white font-bold text-xs">
                            <Landmark className="w-5 h-5 text-white" />
                          </div>
                        </div>

                        <div className="text-left min-w-0">
                          <span className="text-[11px] text-zinc-400 font-medium block leading-tight">
                            {t("withdraw.transferToYourAccount")}
                          </span>
                          <span className="text-sm sm:text-[15px] font-semibold text-white block leading-tight mt-0.5">
                            {bank.bankShortName}
                          </span>
                          <span className="text-xs text-zinc-300 font-mono tracking-wider block leading-tight mt-0.5">
                            {feature ? maskedAccount(bank.accountNumberDisplay) : bank.accountNumberDisplay}
                          </span>
                          <span className="text-[11px] text-zinc-400 block truncate leading-tight mt-0.5">
                            {feature ? (en ? "Withdraw to your registered account only" : "ถอนเข้าบัญชีที่ลงทะเบียนไว้เท่านั้น") : bank.holderLabel}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          router.push("/profile/account");
                        }}
                        className="text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors border-0 cursor-pointer"
                        title={t("withdraw.changeAccount")}
                        aria-label={t("withdraw.changeAccount")}
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  )}
                </ResourceGate>

                {/* 2. จำนวนเงินที่ต้องการถอน */}
                <div className="text-center py-2">
                  <span className="text-xs sm:text-[13px] font-bold text-zinc-400 block mb-2">
                    {t("withdraw.amountLabel")}
                  </span>

                  <div
                    className={`flex w-full items-center justify-center gap-1.5 rounded-xl px-3 py-2 transition-colors sm:gap-2 ${WALLET_AMOUNT_FIELD_CLASS}`}
                  >
                    <span className="text-2xl sm:text-3xl font-black text-display-accent">
                      ฿
                    </span>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={withdrawInput}
                      maxLength={MONEY_AMOUNT_MAX_DIGITS}
                      onChange={(e) => handleWithdrawInput(e.target.value)}
                      aria-label={t("withdraw.amountLabel")}
                      className="text-4xl sm:text-5xl font-black text-white font-mono tracking-tight bg-transparent text-center w-48 sm:w-56 focus:outline-none border-0"
                    />
                  </div>
                </div>

                {/* 3. ยอดถอนได้ & ปุ่มถอนทั้งหมด */}
                <div className="flex items-center justify-between px-1 text-xs">
                  <span className="text-zinc-300 font-bold">
                    {t("withdraw.available", { amount: formatWithdrawMoney(available) })}
                  </span>

                  <button
                    type="button"
                    onClick={() => applyWithdrawAmount(available)}
                    className="text-zinc-300 hover:text-white font-bold text-xs cursor-pointer border-0 bg-transparent transition-colors"
                  >
                    {feature ? (en ? "All" : "ทั้งหมด") : t("withdraw.withdrawAll")}
                  </button>
                </div>

                {/* 4. Quick Amount Pills */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    {withdrawQuickAmounts.map((value) => {
                      const isActive = withdrawAmount === value;
                      return (
                        <button
                          key={value}
                          type="button"
                          onClick={() => applyWithdrawAmount(value)}
                          className={`flex-1 rounded-full py-2 text-xs font-black transition-all cursor-pointer ${walletQuickAmountBtnClass(isActive)}`}
                        >
                          {formatWithdrawAmount(value)}
                        </button>
                      );
                    })}
                  </div>

                  <span className="text-[11px] text-zinc-500 font-medium text-center block">
                    {t("withdraw.quickAmountHint")}
                  </span>
                </div>

                {withdrawMessage && (
                  <p
                    role="alert"
                    className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-medium text-center"
                  >
                    {withdrawMessage}
                  </p>
                )}

                {feature && <button className="text-sm text-[var(--text-secondary)] underline" onClick={() => {
                  setHistoryKind("withdraw");
                  setActiveMainTab("history");
                }}>{en ? "Withdrawal history" : "ประวัติการถอนเงิน"}</button>}
                {/* 5. Action Button: ยืนยันถอนเงิน (Electric Vivid Purple) */}
                <div className="pt-2">
                  <button
                    type="button"
                    disabled={!canConfirmWithdraw || isSubmittingWithdraw}
                    onClick={requestWithdrawConfirm}
                    className="w-full h-12 rounded-xl button-dark-purple flex items-center justify-center gap-2 text-[15px] font-semibold cursor-pointer border-0 active:scale-98 disabled:opacity-60"
                  >
                    {isSubmittingWithdraw ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>{t("shared.submitting")}</span>
                      </span>
                    ) : (
                      <>
                        <ArrowUpRight className="w-4.5 h-4.5 stroke-[2.5]" />
                        <span>{t("withdraw.submit")}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* ----------------------------------------------------- */}
            {/* 1.2 โหมด "ฝาก" - STEP 1                               */}
            {/* ----------------------------------------------------- */}
            {activeActionTab === "deposit" && depositStep === 1 && (
              <div className="wallet-modal-stack">
                {feature && !bankSelected && (<>
                  <ResourceGate resource={depositMethods} loadingLabel={t("deposit.methodsLoading")} errorTitle={t("deposit.methodsError")}>
                    {methods => <ul className="space-y-3" aria-label={t("deposit.methodsAria")}>
                      {methods.filter(method => method.id !== "gateway").map(method => {
                        const bank = method.id === "bank";
                        const { Icon } = METHOD_ICON[method.id];
                        return <li key={method.id}>
                          <button disabled={!bank} className="flex w-full items-center gap-3 rounded-[var(--radius-card)] dialog-surface p-4 text-left disabled:opacity-50" onClick={() => {
                            setDepositChannel("bank");
                            setBankSelected(true);
                          }}>
                            <Icon/><span className="flex-1"><strong>{bank ? (en ? "Bank" : "ธนาคาร") : "TrueMoney"}</strong>
                            <small className="block text-[var(--text-secondary)]">{bank ? (en ? "Transfer and attach a slip for automatic credit" : "โอนเงิน แนบสลิป ยอดเข้าอัตโนมัติ") : (en ? "TrueMoney accounts only" : "ใช้ได้กับบัญชี TrueMoney เท่านั้น")}</small></span>
                            {bank && <ChevronRight/>}
                          </button>
                        </li>;
                      })}
                    </ul>}
                  </ResourceGate>
                  <div className="space-y-1 text-center text-xs text-[var(--text-secondary)]">
                    <strong>{en ? "Secure account" : "บัญชีปลอดภัย"}</strong>
                    <p>{en ? "Demo only • No funds transferred" : "ระบบจำลอง • ไม่มีการโอนเงินจริง"}</p>
                  </div>
                </>)}
                {!feature && (
                <ResourceGate
                  resource={depositMethods}
                  loadingLabel={t("deposit.methodsLoading")}
                  errorTitle={t("deposit.methodsError")}
                >
                  {(methodList) => (
                    <div className="grid grid-cols-3 gap-2.5" aria-label={t("deposit.methodsAria")}>
                      {methodList.map((method) => {
                        const { Icon, color } = METHOD_ICON[method.id];
                        return (
                          <button
                            key={method.id}
                            type="button"
                            onClick={() => setDepositChannel(method.id)}
                            className={`p-2.5 rounded-2xl flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer border-0 ${
                              depositChannel === method.id
                                ? "bg-[var(--bg-surface-2)] ring-1 ring-[var(--brand-violet-400)] text-white m-pop-soft"
                                : "bg-[var(--bg-surface)] text-zinc-400 hover:bg-[var(--bg-surface)]"
                            }`}
                          >
                            <Icon className={`w-5 h-5 ${color}`} />
                            <span className="text-[11px] font-bold">{t(method.titleKey)}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </ResourceGate>)}

                {(!feature || bankSelected) && <>
                {feature && <ResourceGate resource={profile} loadingLabel={t("withdraw.accountLoading")} errorTitle={t("withdraw.accountError")}>
                  {bank => <div className="wallet-surface-card space-y-1 p-3 text-sm">
                    <p>{en ? "Transfer only from" : "โอนจากบัญชี"}</p>
                    <strong>{bank.bankLabel} {maskedAccount(bank.bankAccountNumber)} {en ? "" : "เท่านั้น"}</strong>
                  </div>}
                </ResourceGate>}
                <div className="wallet-surface-card border-0 bg-[var(--bg-surface)]">
                  <span className="mb-2.5 block text-xs font-bold text-zinc-400">
                    {feature ? (en ? "Amount · ฿ 100.00 – ฿ 1,000,000.00" : "จำนวน · ฝากได้ ฿ 100.00 – ฿ 1,000,000.00") : t("deposit.bank.quickAmountHint")}
                  </span>

                  <div className="mb-3 grid grid-cols-3 gap-2">
                    {depositQuickAmounts.map((value) => {
                      const isActive = depositAmount === value;
                      return (
                        <button
                          key={value}
                          type="button"
                          onClick={() => {
                            setDepositAmount(value);
                            setDepositInput(String(value));
                          }}
                          className={`rounded-xl px-1 py-2 text-xs font-black transition-all cursor-pointer ${walletQuickAmountBtnClass(isActive)}`}
                        >
                          ฿{formatDepositAmount(value)}
                        </button>
                      );
                    })}
                  </div>

                  <div className="relative flex items-center">
                    <span className="absolute left-3.5 text-base font-black text-zinc-300">
                      ฿
                    </span>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={depositInput}
                      maxLength={MONEY_AMOUNT_MAX_DIGITS}
                      onChange={(e) => handleDepositInput(e.target.value)}
                      aria-label={feature ? (en ? "Amount" : "จำนวน") : t("deposit.bank.amountLabel")}
                      placeholder={t("deposit.bank.amountLabel")}
                      className={`h-11 w-full rounded-xl pl-9 pr-3 font-mono text-sm font-bold text-white focus:outline-none focus:ring-1 focus:ring-[var(--t-active,var(--primary-start))] ${WALLET_AMOUNT_FIELD_CLASS}`}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  disabled={!validAmount || depositChannel !== "bank"}
                  onClick={() => {
                    // เหมือน glass: มีเฉพาะช่องทางธนาคาร (gateway / truemoney ยังไม่มี step ถัดไป)
                    if (!validAmount || depositChannel !== "bank") return;
                    setDepositStep(2);
                    setDepositMessage(null);
                  }}
                  className="wallet-cta-gold gold-tab gold-tab--cta m-press flex cursor-pointer items-center justify-center gap-2 border-0 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <span>{feature ? (en ? "Next" : "ต่อไป") : t("deposit.bank.next")}</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
                {feature && <button className="p-2 text-sm text-[var(--text-secondary)] underline" onClick={() => {
                  onClose();
                  window.dispatchEvent(new Event("member-support"));
                }}>{en ? "Customer service" : "ฝ่ายบริการลูกค้า"}</button>}
                </>}
              </div>
            )}

          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: โปรโมชั่น (Turnover & Bonus Progress)              */}
        {/* ข้อมูลจาก useMyPromotions (โปรที่รับแล้ว · ยอดฝาก/เทิร์น)  */}
        {/* ========================================================= */}
        {activeMainTab === "promo" && (
          <div key="tab-promo" className="wallet-modal-stack m-fade-up flex-1">
            <div className="flex items-center justify-between p-3 rounded-2xl surface border-0">
              <div className="flex items-center gap-2.5">
                <Bell className="w-4 h-4 text-zinc-400" />
                <span className="text-xs sm:text-[13px] font-semibold text-white">
                  รับโปรโมชั่นด้วยตนเอง
                </span>
              </div>
            </div>

            {/* โปรโมชั่นของฉัน — ข้อมูลเดียวกับ /promotions (GET /api/promotions/mine) */}
            <WalletMyPromotions />

            <div className="pt-2 mt-auto">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  router.push("/profile/account");
                }}
                className="w-full h-12 rounded-xl button-dark-purple flex items-center justify-center text-[15px] font-semibold cursor-pointer border-0 active:scale-98"
              >
                <span>จัดการบัญชี</span>
              </button>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 3: ประวัติ (History: Deposit & Withdraw)              */}
        {/* ========================================================= */}
        {activeMainTab === "history" && (
          <div key="tab-history" className="m-fade-up flex min-h-0 flex-1 flex-col">
            <TransactionsPageContent
              activeKind={historyKind}
              onSelectKind={setHistoryKind}
              isAuthenticated={isAuthenticated}
              embedded
              compact
              onDatePickerOpenChange={setHistoryDatePickerOpen}
            />
          </div>
        )}
      </div>
    </div>

    )}
    <WalletConfirmDialog
      kind="withdraw"
      amount={withdrawAmount}
      open={confirmKind !== null}
      loading={isSubmittingWithdraw}
      destination={
        feature && profile.data ? { bank: profile.data.bankLabel, account: maskedAccount(profile.data.bankAccountNumber) } : withdrawAccount.data
          ? { bank: withdrawAccount.data.bankShortName, account: withdrawAccount.data.accountNumberDisplay }
          : undefined
      }
      onClose={() => {
        if (!isSubmittingDeposit && !isSubmittingWithdraw) setConfirmKind(null);
      }}
      onConfirm={() => {
        if (confirmKind === "withdraw") void handleConfirmWithdraw();
      }}
    />
    </>
  );
}
