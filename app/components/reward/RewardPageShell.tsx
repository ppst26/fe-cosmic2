"use client";

import React from "react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { HeaderBar } from "@/components/layout/HeaderBar";
import { Footer } from "@/components/layout/Footer";
import { useT } from "@/lib/i18n/I18nProvider";

/** โครงหน้า /reward/* — HeaderBar + Breadcrumb + Footer แบบเดียวกับ gems-store */
export function RewardPageShell({
  title,
  parent,
  children,
}: {
  title: string;
  /** แสดง breadcrumb ชั้นกลาง (ศูนย์รางวัล) สำหรับหน้าย่อย */
  parent?: boolean;
  children: React.ReactNode;
}) {
  const t = useT("rewards");
  const items: { label: string; href?: string }[] = [{ label: "หน้าแรก", href: "/" }];
  if (parent) items.push({ label: t("hub.title"), href: "/reward" });
  items.push({ label: title });

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white flex flex-col selection:bg-purple-500 selection:text-[#26262a]">
      <HeaderBar />
      <main className="flex-1 w-full max-w-2xl mx-auto px-3.5 sm:px-5 py-3 sm:py-5">
        <Breadcrumb items={items} shareTitle={`${title} - XGAMBET PRO`} />
        {children}
      </main>
      <Footer />
    </div>
  );
}
