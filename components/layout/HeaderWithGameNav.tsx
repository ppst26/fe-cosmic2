"use client";

import React from "react";
import { HeaderBar, type HeaderProps } from "./HeaderBar";
import { CategoryNav } from "./CategoryNav";
import { useInFeatureChrome } from "./FeatureChromeContext";

/**
 * HeaderBar + แถบหมวดเกม (desktop) — หน้าฟีเจอร์ที่ไม่ใช่ lobby แต่ยังสลับหมวดเกมได้
 * เรียกจาก LoggedInStandaloneShell, RewardPageShell, vip/referral ฯลฯ
 */
export function HeaderWithGameNav(props: HeaderProps) {
  /** อยู่ใน FeatureChromeShell แล้ว = shell วาด header/nav ให้ครั้งเดียว */
  if (useInFeatureChrome()) return null;
  return (
    <>
      <HeaderBar {...props} />
      <CategoryNav />
    </>
  );
}
