"use client";

import React from "react";
import { HeaderBar, type HeaderProps } from "./HeaderBar";
import { CategoryNav } from "./CategoryNav";

/**
 * HeaderBar + แถบหมวดเกม (desktop) — หน้าฟีเจอร์ที่ไม่ใช่ lobby แต่ยังสลับหมวดเกมได้
 * เรียกจาก LoggedInStandaloneShell, RewardPageShell, vip/referral ฯลฯ
 */
export function HeaderWithGameNav(props: HeaderProps) {
  return (
    <>
      <HeaderBar {...props} />
      <CategoryNav />
    </>
  );
}
