"use client";

import React from "react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { HeaderBar } from "@/components/layout/HeaderBar";
import { Footer } from "@/components/layout/Footer";
import { GemsStorePageContent } from "@/app/components/gems-store/GemsStorePageContent";
import { useT } from "@/lib/i18n/I18nProvider";

export default function ShopPage() {
  const t = useT("rewards");

  return (
    <div className="min-h-screen page text-white flex flex-col selection:bg-purple-500 selection:text-[#0d141d]">
      <HeaderBar />
      <main className="flex-1 w-full max-w-[var(--lobby-content-max)] mx-auto px-3.5 sm:px-5 lg:px-6 py-1.5 sm:py-5">
        <Breadcrumb
          items={[
            { label: "หน้าแรก", href: "/" },
            { label: t("gemsStore.title") },
          ]}
        />
        <GemsStorePageContent />
      </main>
      <Footer />
    </div>
  );
}
