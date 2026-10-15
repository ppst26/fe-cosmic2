"use client";

import { usePresence } from "@/lib/usePresence";
import React, { useState, useEffect, useRef } from "react";
import {
  X,
  ChevronLeft,
  Landmark,
  QrCode,
  Smartphone,
  Copy,
  Check,
  Bell,
  ChevronRight,
  AlertCircle,
  ImageIcon,
  Plus,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { useAuth } from "@/app/components/auth/AuthProvider";
import { usePendingTransaction } from "@/context/PendingTransactionContext";
import { useRouter } from "@/lib/i18n/navigation";
import { useT } from "@/lib/i18n/I18nProvider";
import { ResourceGate } from "@/app/components/ui/ResourceGate";
import { MONEY_AMOUNT_MAX_DIGITS, sanitizeMoneyAmount } from "@/lib/fieldInput";
import {
  formatDepositAmount,
  formatDepositTransferAmount,
  formatWithdrawAmount,
  formatWithdrawMoney,
} from "@/lib/format";
import { submitDeposit } from "@/lib/api/deposit";
import { submitWithdraw } from "@/lib/api/withdraw";
import { useWallet } from "@/app/hooks/api/account";
import {
  useDepositBankAccount,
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
  const bankAccount = useDepositBankAccount();
  const withdrawQuick = useWithdrawQuickAmounts();
  const withdrawAccount = useWithdrawAccount();
  const withdrawBalance = useWithdrawBalance();
  const wallet = useWallet();

  // Top level tabs: "deposit-withdraw" | "promo" | "history"
  const [activeMainTab, setActiveMainTab] = useState<"deposit-withdraw" | "promo" | "history">(initialTab);

  // Sub-tabs for deposit-withdraw: "deposit" | "withdraw"
  const [activeActionTab, setActiveActionTab] = useState<"deposit" | "withdraw">(initialSubTab);

  const [historyKind, setHistoryKind] = useState<TransactionKind>(
    initialHistorySubTab === "withdraw-history" ? "withdraw" : "deposit",
  );

  // Deposit: ช่องทาง · ยอด (ตัวเลขล้วน) · ชื่อไฟล์สลิป
  const defaultDepositAmount = depositQuick.data?.defaultAmount ?? 0;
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
  const [copiedBank, setCopiedBank] = useState(false);

  // Deposit Steps: 1 (ช่องทาง + ยอด) -> 2 (ยืนยัน + แนบสลิป)
  const [depositStep, setDepositStep] = useState<1 | 2>(1);
  const [attachedSlip, setAttachedSlip] = useState<string | null>(null);
  const [isSubmittingDeposit, setIsSubmittingDeposit] = useState(false);
  const [depositMessage, setDepositMessage] = useState<string | null>(null);
  const slipInputRef = useRef<HTMLInputElement>(null);

  // Withdraw
  /** ยังโหลดยอดถอนได้ไม่เสร็จ = 0 → ปุ่มยืนยันกดไม่ได้ */
  const available = withdrawBalance.data ?? 0;
  const defaultWithdrawAmount = withdrawQuick.data?.defaultAmount ?? 0;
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
    setAttachedSlip(null);
    setCopiedBank(false);
    setIsSubmittingDeposit(false);
    setDepositMessage(null);
    setWithdrawAmount(defaultWithdrawAmount);
    setWithdrawInput(defaultWithdrawAmount ? String(defaultWithdrawAmount) : "");
    setIsSubmittingWithdraw(false);
    setWithdrawMessage(null);
    setConfirmKind(null);
  };

  // Synchronize state when modal is opened / reset when closed
  useEffect(() => {
    if (isOpen) {
      setActiveMainTab(initialTab);
      setActiveActionTab(initialSubTab);
      setHistoryKind(initialHistorySubTab === "withdraw-history" ? "withdraw" : "deposit");
      setDepositStep(1);
      setConfirmKind(null);
    } else {
      resetForms();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialTab, initialSubTab, initialHistorySubTab]);

  const depositChannelLabel = (() => {
    const method = depositMethods.data?.find((m) => m.id === depositChannel);
    return method ? t(method.titleKey) : "";
  })();

  const canConfirmWithdraw = withdrawAmount > 0 && withdrawAmount <= available;
  const depositQuickAmounts = depositQuick.data?.amounts ?? [];
  const withdrawQuickAmounts = withdrawQuick.data?.amounts ?? [];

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
  if (!presence.render) return null;

  const handleCopyAccount = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedBank(true);
      window.setTimeout(() => setCopiedBank(false), 2000);
    } catch {
      /* clipboard ไม่พร้อม */
    }
  };

  const handleSlipUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAttachedSlip(e.target.files?.[0]?.name ?? null);
  };

  const requestWithdrawConfirm = () => {
    if (!canConfirmWithdraw) return;
    setConfirmKind("withdraw");
  };

  const requestDepositConfirm = () => {
    if (depositAmount <= 0) return;
    setConfirmKind("deposit");
  };

  const handleConfirmDeposit = async () => {
    const amount = depositAmount;
    if (amount <= 0) return;
    setIsSubmittingDeposit(true);
    setDepositMessage(null);
    const result = await submitDeposit({ amount, methodId: depositChannel });
    setIsSubmittingDeposit(false);
    setConfirmKind(null);
    if (!result.ok) {
      setDepositMessage(result.error);
      return;
    }
    wallet.refresh();
    resetForms();
    onDepositCompleted?.(amount);
    onClose();
    showPendingDeposit(amount);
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
    onWithdrawCompleted?.(amount);
    onClose();
    showPendingWithdraw(amount);
  };

  return (
    <>
    <div data-presence={presence.state} className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-4 select-none animate-fade-in">
      {/* 1. Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* 2. Modal Container (Black-Purple Theme & Thrill Borderless Aesthetic) */}
      <div className="m-dialog-panel wallet-modal-panel relative z-10 flex w-full max-w-[440px] max-h-[92vh] flex-col overflow-y-auto border-0 rounded-[26px] shadow-[0_20px_60px_rgba(0,0,0,0.85)] sm:rounded-[30px]">
        {/* ========================================================= */}
        {/* Step 2 Header: สำหรับฝากเงิน Step 2                          */}
        {/* ========================================================= */}
        {activeMainTab === "deposit-withdraw" && activeActionTab === "deposit" && depositStep === 2 ? (
          <div className="relative flex items-center justify-between pb-3 mb-2 border-b border-white/[0.05]">
            <button
              type="button"
              onClick={() => {
                setDepositStep(1);
                setCopiedBank(false);
                setDepositMessage(null);
              }}
              aria-label={t("deposit.confirm.back")}
              className="w-8 h-8 rounded-full bg-[var(--bg-surface-2)] hover:bg-[var(--surface-4)] text-zinc-300 hover:text-white flex items-center justify-center transition-all cursor-pointer border-0 active:scale-95"
            >
              <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
            </button>

            <div className="text-center">
              <h3 className="text-base font-semibold text-white leading-tight">
                {t("deposit.confirm.title")}
              </h3>
              <span className="text-[11px] text-zinc-400 font-medium">
                {t("deposit.confirm.step", { current: 2, total: 2 })}
              </span>
            </div>

            <div className="w-8 h-8" />
          </div>
        ) : (
          /* ========================================================= */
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
            {!(activeActionTab === "deposit" && depositStep === 2) && (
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
                            {bank.accountNumberDisplay}
                          </span>
                          <span className="text-[11px] text-zinc-400 block truncate leading-tight mt-0.5">
                            {bank.holderLabel}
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

                  <div className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[color-mix(in_srgb,var(--t-active,var(--primary-start))_45%,transparent)] bg-[color-mix(in_srgb,var(--t-active,var(--primary-start))_14%,var(--bg-surface))] px-3 py-2 sm:gap-2">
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
                    {t("withdraw.withdrawAll")}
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
                          className={`flex-1 py-2 rounded-full text-xs font-black transition-all cursor-pointer border-0 ${
                            isActive
                              ? "bg-[linear-gradient(135deg,var(--t-ga,var(--primary-start)),var(--t-gb,var(--primary-end)))] text-[#ffffff]"
                              : "bg-[color-mix(in_srgb,var(--t-active,var(--primary-start))_18%,var(--bg-surface))] text-[var(--text-primary)] hover:brightness-95"
                          }`}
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
                {/* เลือกช่องทางฝาก */}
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
                </ResourceGate>

                {/* กล่องจำนวนเงินที่ต้องการฝาก */}
                <div className="wallet-surface-card border-0 bg-[var(--bg-surface)]">
                  <span className="mb-2.5 block text-xs font-bold text-zinc-400">
                    {t("deposit.bank.quickAmountHint")}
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
                          className={`py-2 px-1 rounded-xl text-xs font-black transition-all cursor-pointer border-0 ${
                            isActive
                              ? "bg-[linear-gradient(135deg,var(--t-ga,var(--primary-start)),var(--t-gb,var(--primary-end)))] text-[#ffffff]"
                              : "bg-[color-mix(in_srgb,var(--t-active,var(--primary-start))_18%,var(--bg-surface))] text-[var(--text-primary)] hover:brightness-95"
                          }`}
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
                      aria-label={t("deposit.bank.amountLabel")}
                      placeholder={t("deposit.bank.amountLabel")}
                      className="w-full h-11 pl-9 pr-3 rounded-xl bg-[color-mix(in_srgb,var(--t-active,var(--primary-start))_14%,var(--bg-surface))] border border-[color-mix(in_srgb,var(--t-active,var(--primary-start))_45%,transparent)] text-white font-mono font-bold text-sm focus:outline-none focus:ring-1 focus:ring-[var(--t-active,var(--primary-start))]"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  disabled={depositAmount <= 0 || depositChannel !== "bank"}
                  onClick={() => {
                    // เหมือน glass: มีเฉพาะช่องทางธนาคาร (gateway / truemoney ยังไม่มี step ถัดไป)
                    if (depositAmount <= 0 || depositChannel !== "bank") return;
                    setDepositStep(2);
                    setDepositMessage(null);
                  }}
                  className="wallet-cta-gold gold-tab gold-tab--cta m-press flex cursor-pointer items-center justify-center gap-2 border-0 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <span>{t("deposit.bank.next")}</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* ----------------------------------------------------- */}
            {/* 1.3 โหมด "ฝาก" - STEP 2 (ยืนยันและแนบสลิป)             */}
            {/* ----------------------------------------------------- */}
            {activeActionTab === "deposit" && depositStep === 2 && (
              <div className="wallet-modal-stack animate-fade-in">
                {/* 1. การ์ดยอดเงินที่ต้องโอน */}
                <div className="rounded-[22px] surface p-4 text-center border-0">
                  <span className="text-xs sm:text-[13px] font-bold text-zinc-400 block mb-1">
                    {t("deposit.confirm.transferAmount")}
                  </span>
                  <div className="inline-flex items-baseline justify-center gap-1.5 my-1">
                    <span className="text-xl sm:text-2xl font-black text-display-accent">
                      ฿
                    </span>
                    <span className="text-3xl sm:text-4xl font-black text-white font-mono tracking-tight">
                      {formatDepositTransferAmount(depositAmount)}
                    </span>
                  </div>
                </div>

                {/* 2. การ์ดข้อมูลบัญชีรับเงินของระบบ */}
                <ResourceGate
                  resource={bankAccount}
                  loadingLabel={t("deposit.bankAccountLoading")}
                  errorTitle={t("deposit.bankAccountError")}
                >
                  {(bank) => (
                    <div className="rounded-[22px] surface p-4 border-0">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-[#12803b] flex items-center justify-center flex-shrink-0 border border-white/10">
                          <Landmark className="w-6 h-6 text-white" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm sm:text-[15px] font-semibold text-white leading-tight">
                            {bank.bankName}
                          </h4>
                          <p className="text-xs text-zinc-300 font-medium mt-0.5 truncate">
                            {t("deposit.confirm.accountNameLabel")}
                            {bank.accountName}
                          </p>

                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-sm sm:text-base font-black text-white font-mono tracking-wider select-all">
                              {bank.accountNumberDisplay}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopyAccount(bank.accountNumberCopy)}
                              className="p-1 rounded-lg hover:bg-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer border-0"
                              title={t("shared.copyAccountNumber")}
                              aria-label={t("shared.copyAccountNumber")}
                            >
                              {copiedBank ? (
                                <Check className="w-4 h-4 text-emerald-400" />
                              ) : (
                                <Copy className="w-4 h-4" />
                              )}
                            </button>
                          </div>
                          {copiedBank && (
                            <p className="mt-1 text-[11px] text-emerald-400" role="status">
                              {t("shared.copied")}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="mt-3 pt-2 border-t border-white/[0.04] text-center">
                        <span className="text-[10px] text-zinc-500 font-medium">
                          {bank.sampleBadgeLabel || t("deposit.confirm.sampleNote")}
                        </span>
                      </div>
                    </div>
                  )}
                </ResourceGate>

                {/* 3. ส่วนแนบสลิปการโอน */}
                <div>
                  <label className="text-xs sm:text-[13px] font-semibold text-white mb-2 block">
                    {t("deposit.confirm.slipTitle")}
                  </label>

                  <label
                    htmlFor="slip-upload-input"
                    className="relative rounded-[20px] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-2)] border-2 border-dashed border-purple-500/30 hover:border-purple-500/60 p-3.5 flex items-center justify-between cursor-pointer transition-all group"
                  >
                    <input
                      id="slip-upload-input"
                      ref={slipInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleSlipUpload}
                      className="hidden"
                    />

                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-[var(--bg-surface-2)] flex items-center justify-center text-zinc-300 group-hover:text-white transition-colors">
                        {attachedSlip ? (
                          <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                        ) : (
                          <ImageIcon className="w-6 h-6" />
                        )}
                      </div>

                      <div className="min-w-0">
                        <span className="text-xs sm:text-[13px] font-bold text-white block truncate">
                          {attachedSlip ?? t("deposit.confirm.slipPick")}
                        </span>
                        <span className="text-[10px] text-zinc-400 block truncate">
                          {attachedSlip ? t("deposit.confirm.slipChange") : t("deposit.confirm.slipFromDevice")}
                        </span>
                      </div>
                    </div>

                    <div className="w-7 h-7 rounded-full bg-[var(--bg-surface-2)] text-white group-hover:bg-[var(--brand-violet-400)] group-hover:text-[var(--cta-gold-fg)] flex items-center justify-center flex-shrink-0 transition-colors">
                      <Plus className="w-4 h-4 stroke-[2.5]" />
                    </div>
                  </label>

                  <span className="text-[10px] sm:text-[11px] font-medium text-zinc-400 mt-1.5 block">
                    {t("deposit.confirm.slipHint")}
                  </span>
                </div>

                {depositMessage && (
                  <p
                    role="alert"
                    className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-medium text-center"
                  >
                    {depositMessage}
                  </p>
                )}

                {/* 4. Action Button: ยืนยันการฝากเงิน */}
                <div className="pt-2">
                  <button
                    type="button"
                    disabled={depositAmount <= 0 || isSubmittingDeposit}
                    onClick={requestDepositConfirm}
                    className="w-full h-12 rounded-xl button-dark-purple flex items-center justify-center gap-2 text-[15px] font-semibold cursor-pointer border-0 active:scale-98 disabled:opacity-60"
                  >
                    {isSubmittingDeposit ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>{t("shared.submitting")}</span>
                      </span>
                    ) : (
                      <span>{t("deposit.confirm.submit")}</span>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: โปรโมชั่น (Turnover & Bonus Progress)              */}
        {/* ยังเป็นข้อมูลคงที่ — glass ไม่มี API/hook เงื่อนไขเทิร์น    */}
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

            <div className="wallet-surface-card space-y-3 border-0 bg-[var(--bg-surface)]">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-white">-</span>
                <span className="text-zinc-300 font-semibold">เติมครั้งแรก</span>
              </div>

              <div className="p-2.5 rounded-xl bg-rose-500/15 border border-rose-500/25 flex items-center gap-2 text-[11px] font-bold text-rose-300 text-center justify-center">
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                <span>ลูกค้าต้องทำตามเงื่อนไขที่กำหนดให้ครบถึงจะถอนได้</span>
              </div>

              <div className="space-y-2 pt-1 text-xs">
                <div className="flex items-center justify-between font-bold">
                  <span className="text-white font-semibold">เงื่อนไขที่ 1</span>
                </div>

                <div className="flex items-center justify-between text-zinc-400">
                  <span>ยอดเทิร์นที่ต้องทำ</span>
                  <span className="font-mono font-bold text-white">฿0</span>
                </div>

                <div className="flex items-center justify-between text-zinc-400">
                  <span className="text-zinc-300 font-bold">ยอดเทิร์นปัจจุบัน</span>
                  <span className="cosmic-value cosmic-value--info font-mono font-bold">฿0 / ฿0</span>
                </div>

                <div className="flex items-center justify-between text-zinc-400">
                  <span>ต้องทำเทิร์นอีก</span>
                  <span className="font-mono font-bold text-white">฿0</span>
                </div>
              </div>

              <div className="pt-2 text-center text-[10px] text-zinc-400 font-medium">
                &gt;&gt;หมายเหตุ : นับเป็นจำนวนครั้งที่เดิมพัน&lt;&lt;
              </div>
            </div>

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
            />
          </div>
        )}
      </div>
    </div>

    <WalletConfirmDialog
      kind={confirmKind ?? "deposit"}
      amount={confirmKind === "withdraw" ? withdrawAmount : depositAmount}
      open={confirmKind !== null}
      loading={confirmKind === "deposit" ? isSubmittingDeposit : isSubmittingWithdraw}
      channelLabel={depositChannelLabel}
      destination={
        withdrawAccount.data
          ? { bank: withdrawAccount.data.bankShortName, account: withdrawAccount.data.accountNumberDisplay }
          : undefined
      }
      onClose={() => {
        if (!isSubmittingDeposit && !isSubmittingWithdraw) setConfirmKind(null);
      }}
      onConfirm={() => {
        if (confirmKind === "deposit") void handleConfirmDeposit();
        else if (confirmKind === "withdraw") void handleConfirmWithdraw();
      }}
    />
    </>
  );
}
