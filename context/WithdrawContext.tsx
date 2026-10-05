"use client";

/**
 * WithdrawProvider - alias สำหรับ DepositProvider
 * เนื่องจาก WalletModal รองรับทั้ง deposit และ withdraw อยู่แล้ว
 */
export { useDeposit as useWithdraw, DepositProvider as WithdrawProvider } from "./DepositContext";
