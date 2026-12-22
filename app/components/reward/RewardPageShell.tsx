"use client";

import { useFeatureChromeMode } from "@/components/layout/FeatureChromeContext";
import { FeatureRouteDialog } from "@/components/layout/FeatureRouteDialog";

import React from "react";
import { PageSubHeader } from "@/components/layout/PageSubHeader";
import { HeaderWithGameNav } from "@/components/layout/HeaderWithGameNav";
import { Footer } from "@/components/layout/Footer";
import { FeaturePageTitle } from "@/components/layout/FeaturePageTitle";

/** โครงหน้า /reward/* — HeaderBar + PageSubHeader + Footer แบบเดียวกับ gems-store */
export function RewardPageShell({
  title,
  parent,
  children,
}: {
  title: string;
  /** หน้าย่อยของศูนย์รางวัล — ปุ่มย้อนกลับไป /reward */
  parent?: boolean;
  children: React.ReactNode;
}) {
  const mode = useFeatureChromeMode();
  if (mode === "hub") return <>{children}</>;
  if (mode === "dialog") {
    return <FeatureRouteDialog title={title}>{children}</FeatureRouteDialog>;
  }

  return (
    <div className="min-h-screen page text-white flex flex-col selection:bg-purple-500 selection:text-[#0d141d]">
      <HeaderWithGameNav />
      <main className="feature-page-container flex-1 px-4 py-1.5 sm:px-5 sm:py-5 lg:px-6">
        <PageSubHeader title={title} backHref={parent ? "/reward" : "/"} className="-mx-4 -mt-1.5 mb-4 sm:-mx-5 sm:-mt-5 md:hidden" />
        <FeaturePageTitle className="hidden md:block">{title}</FeaturePageTitle>
        {children}
      </main>
      <Footer />
    </div>
  );
}
