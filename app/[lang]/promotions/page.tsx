"use client";

import { LoggedInStandaloneShell } from "@/components/layout/LoggedInStandaloneShell";
import { PromotionsHubPageContent } from "@/app/components/promotions/PromotionsHubPageContent";
import { useT } from "@/lib/i18n/I18nProvider";

export default function PromotionsPage() {
  const t = useT("promotions");
  return (
    <div className="lg:hidden">
      <LoggedInStandaloneShell title={t("title")} breadcrumbLabel={t("title")} backHref="/" activeCat="home">
        <PromotionsHubPageContent />
      </LoggedInStandaloneShell>
    </div>
  );
}
