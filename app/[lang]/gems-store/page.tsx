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
      <main className="flex-1 w-full max-w-2xl mx-auto px-3.5 sm:px-5 py-3 sm:py-5">
        <Breadcrumb
          showShare={false}
          items={[
            { label: "หน้าแรก", href: "/" },
            { label: t("gemsStore.title") },
          ]}
          shareTitle={`${t("gemsStore.title")} - CMB Neptune`}
        />
        <GemsStorePageContent />
      </main>
      <Footer />
    </div>
  );
}
