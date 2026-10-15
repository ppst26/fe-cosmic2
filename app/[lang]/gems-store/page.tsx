"use client";

import React from "react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { HeaderWithGameNav } from "@/components/layout/HeaderWithGameNav";
import { Footer } from "@/components/layout/Footer";
import { FeaturePageTitle } from "@/components/layout/FeaturePageTitle";
import { GemsStorePageContent } from "@/app/components/gems-store/GemsStorePageContent";
import { useT } from "@/lib/i18n/I18nProvider";

export default function ShopPage() {
  const t = useT("rewards");

  return (
    <div className="min-h-screen page text-white flex flex-col selection:bg-purple-500 selection:text-[#0d141d]">
      <HeaderWithGameNav />
      <main className="feature-page-container flex-1 px-3.5 py-1.5 sm:px-5 sm:py-5 lg:px-6">
        <Breadcrumb
          className="mb-1"
          items={[
            { label: "หน้าแรก", href: "/" },
            { label: t("gemsStore.title") },
          ]}
        />
        <FeaturePageTitle>{t("gemsStore.title")}</FeaturePageTitle>
        <GemsStorePageContent />
      </main>
      <Footer />
    </div>
  );
}
