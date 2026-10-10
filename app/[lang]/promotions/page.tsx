"use client";

import React from "react";
import { LoggedInStandaloneShell } from "@/components/layout/LoggedInStandaloneShell";
import { PromotionsHubPageContent } from "@/app/components/promotions/PromotionsHubPageContent";
import { useT } from "@/lib/i18n/I18nProvider";

/** หน้าโปรโมชั่น (/promotions) */
export default function PromotionsPage() {
  const t = useT("promotions");
  return (
    <LoggedInStandaloneShell
      title={t("title")}
      breadcrumbLabel={t("title")}
      breadcrumbItems={[{ label: t("breadcrumbHome"), href: "/" }, { label: t("title") }]}
      hidePageTitle
      showBackButton={false}
      shareTitle={t("shareTitle")}
      activeCat="home"
    >
      <PromotionsHubPageContent />
    </LoggedInStandaloneShell>
  );
}
