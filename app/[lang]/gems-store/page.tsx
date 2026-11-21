"use client";

import React from "react";
import { PageSubHeader } from "@/components/layout/PageSubHeader";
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
        <PageSubHeader title={t("gemsStore.title")} backHref="/" className="-mx-3.5 -mt-1.5 mb-3 sm:-mx-5 sm:-mt-5 md:hidden" />
        <FeaturePageTitle className="hidden md:block">{t("gemsStore.title")}</FeaturePageTitle>
        <GemsStorePageContent />
      </main>
      <Footer />
    </div>
  );
}
