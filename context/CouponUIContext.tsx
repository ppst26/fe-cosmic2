"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo } from "react";
import { useAuth } from "@/app/components/auth/AuthProvider";
import { useOverlayLayer } from "@/app/hooks/useOverlayLayer";
import { useAuthUI } from "@/context/AuthUIContext";

interface CouponUIContextValue {
  isOpen: boolean;
  openCoupon: () => void;
  closeCoupon: () => void;
}

const CouponUIContext = createContext<CouponUIContextValue | null>(null);

/** เปิด CouponModal ทั่วแอป — sync ?layer=coupon · ยังไม่ล็อกอินจะพาไปหน้า login */
export function CouponUIProvider({ children }: { children: React.ReactNode }) {
  const { isAuthenticated: isLoggedIn, isLoading } = useAuth();
  const { openLogin } = useAuthUI();
  const { isOpen: layerOpen, open, close } = useOverlayLayer("coupon");

  const openCoupon = useCallback(() => {
    if (!isLoading && !isLoggedIn) {
      openLogin();
      return;
    }
    open();
  }, [isLoading, isLoggedIn, openLogin, open]);

  /** ?layer=coupon โดยไม่ล็อกอิน → ปิดคูปองแล้วเปิด login */
  useEffect(() => {
    if (!layerOpen || isLoading || isLoggedIn) return;
    close();
    openLogin();
  }, [layerOpen, isLoading, isLoggedIn, close, openLogin]);

  const isOpen = layerOpen && isLoggedIn;

  const value = useMemo(
    () => ({ isOpen, openCoupon, closeCoupon: close }),
    [isOpen, openCoupon, close],
  );

  return <CouponUIContext.Provider value={value}>{children}</CouponUIContext.Provider>;
}

export function useCouponUI(): CouponUIContextValue {
  const ctx = useContext(CouponUIContext);
  if (!ctx) {
    throw new Error("useCouponUI ต้องใช้ภายใน CouponUIProvider");
  }
  return ctx;
}
