"use client";

import React from "react";
import dynamic from "next/dynamic";
import { useEverOpen } from "@/lib/useEverOpen";
import { useCouponUI } from "@/context/CouponUIContext";

const CouponModal = dynamic(() => import("@/components/CouponModal").then((m) => m.CouponModal));

export function GlobalCouponOverlay() {
  const { isOpen, closeCoupon } = useCouponUI();
  const mounted = useEverOpen(isOpen);
  return mounted ? <CouponModal isOpen={isOpen} onClose={closeCoupon} /> : null;
}
