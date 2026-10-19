"use client";

import React, { createContext, useContext, useState, useMemo, useCallback, useEffect } from "react";
import dynamic from "next/dynamic";
import { useEverOpen } from "@/lib/useEverOpen";
import { useAuth } from "@/app/components/auth/AuthProvider";
import { useOverlayLayer } from "@/app/hooks/useOverlayLayer";
import { useAuthUI } from "@/context/AuthUIContext";

/** WalletModal หนัก (900+ บรรทัด + แท็บโปร/ประวัติ) — โหลด chunk ตอนเปิดครั้งแรกเท่านั้น */
const WalletModal = dynamic(() => import("@/components/WalletModal").then((m) => m.WalletModal));

type WalletMainTab = "deposit-withdraw" | "promo" | "history";
type WalletActionSubTab = "deposit" | "withdraw";
type WalletHistorySubTab = "deposit-history" | "withdraw-history";

interface DepositContextValue {
  openDeposit: () => void;
  closeDeposit: () => void;
  openWithdraw: () => void;
  closeWithdraw: () => void;
  openWalletPromo: () => void;
  openWalletHistory: (subTab?: WalletHistorySubTab) => void;
  isOpen: boolean;
}

const DepositContext = createContext<DepositContextValue | null>(null);

/**
 * กระเป๋าเงิน (ฝาก / ถอน / โปร / ประวัติใน modal) — ใช้ WalletModal ของธีม
 * ฝาก/ถอน sync ?layer=deposit|withdraw กับ URL (เหมือน glass) · โปร/ประวัติเป็น state ภายใน
 * ยังไม่ล็อกอิน → พาไปหน้า login
 */
export function DepositProvider({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const { openLogin } = useAuthUI();
  const deposit = useOverlayLayer("deposit");
  const withdraw = useOverlayLayer("withdraw");
  const [localOpen, setLocalOpen] = useState(false);
  const [localTab, setLocalTab] = useState<Exclude<WalletMainTab, "deposit-withdraw">>("promo");
  const [historySubTab, setHistorySubTab] = useState<WalletHistorySubTab>("deposit-history");

  const layerOpen = deposit.isOpen || withdraw.isOpen;
  const anyRequested = layerOpen || localOpen;

  const { close: closeDepositLayer } = deposit;
  const { close: closeWithdrawLayer } = withdraw;

  /** ?layer=deposit|withdraw โดยไม่ล็อกอิน → ปิดแล้วเปิด login */
  useEffect(() => {
    if (!anyRequested || isLoading || isAuthenticated) return;
    if (deposit.isOpen) closeDepositLayer();
    else if (withdraw.isOpen) closeWithdrawLayer();
    setLocalOpen(false);
    openLogin();
  }, [anyRequested, isLoading, isAuthenticated, deposit.isOpen, withdraw.isOpen, closeDepositLayer, closeWithdrawLayer, openLogin]);

  const guard = useCallback(() => {
    if (isLoading) return false;
    if (!isAuthenticated) {
      openLogin();
      return false;
    }
    return true;
  }, [isAuthenticated, isLoading, openLogin]);

  const openDeposit = useCallback(() => {
    if (!guard()) return;
    setLocalOpen(false);
    deposit.open();
  }, [guard, deposit]);

  const openWithdraw = useCallback(() => {
    if (!guard()) return;
    setLocalOpen(false);
    withdraw.open();
  }, [guard, withdraw]);

  const openWalletPromo = useCallback(() => {
    if (!guard()) return;
    if (deposit.isOpen) closeDepositLayer();
    else if (withdraw.isOpen) closeWithdrawLayer();
    setLocalTab("promo");
    setLocalOpen(true);
  }, [guard, deposit.isOpen, withdraw.isOpen, closeDepositLayer, closeWithdrawLayer]);

  const openWalletHistory = useCallback(
    (subTab: WalletHistorySubTab = "deposit-history") => {
      if (!guard()) return;
      if (deposit.isOpen) closeDepositLayer();
      else if (withdraw.isOpen) closeWithdrawLayer();
      setLocalTab("history");
      setHistorySubTab(subTab);
      setLocalOpen(true);
    },
    [guard, deposit.isOpen, withdraw.isOpen, closeDepositLayer, closeWithdrawLayer],
  );

  const closeDeposit = useCallback(() => {
    if (deposit.isOpen) closeDepositLayer();
    else if (withdraw.isOpen) closeWithdrawLayer();
    setLocalOpen(false);
  }, [deposit.isOpen, withdraw.isOpen, closeDepositLayer, closeWithdrawLayer]);

  const modalOpen = anyRequested && isAuthenticated;
  const mainTab: WalletMainTab = layerOpen ? "deposit-withdraw" : localTab;
  const actionSubTab: WalletActionSubTab = withdraw.isOpen ? "withdraw" : "deposit";

  const walletMounted = useEverOpen(modalOpen);

  const value = useMemo(
    () => ({
      openDeposit,
      closeDeposit,
      openWithdraw,
      closeWithdraw: closeDeposit,
      openWalletPromo,
      openWalletHistory,
      isOpen: modalOpen,
    }),
    [modalOpen, openDeposit, closeDeposit, openWithdraw, openWalletPromo, openWalletHistory],
  );

  return (
    <DepositContext.Provider value={value}>
      {children}
      {walletMounted ? (
      <WalletModal
        isOpen={modalOpen}
        onClose={closeDeposit}
        initialTab={mainTab}
        initialSubTab={actionSubTab}
        initialHistorySubTab={historySubTab}
      />
      ) : null}
    </DepositContext.Provider>
  );
}

export function useDeposit(): DepositContextValue {
  const ctx = useContext(DepositContext);
  if (!ctx) {
    throw new Error("useDeposit ต้องใช้ภายใน DepositProvider");
  }
  return ctx;
}
