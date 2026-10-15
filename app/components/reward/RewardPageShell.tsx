"use client";

import React from "react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { HeaderWithGameNav } from "@/components/layout/HeaderWithGameNav";
import { Footer } from "@/components/layout/Footer";
import { FeaturePageTitle } from "@/components/layout/FeaturePageTitle";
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
    <div className="min-h-screen page text-white flex flex-col selection:bg-purple-500 selection:text-[#0d141d]">
      <HeaderWithGameNav />
      <main className="feature-page-container flex-1 px-3.5 py-1.5 sm:px-5 sm:py-5 lg:px-6">
        <Breadcrumb items={items} className="mb-1" />
        <FeaturePageTitle>{title}</FeaturePageTitle>
        {children}
      </main>
      <Footer />
    </div>
  );
}
