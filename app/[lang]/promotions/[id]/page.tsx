"use client";

import React from "react";
import { useParams } from "next/navigation";
import { LoggedInStandaloneShell } from "@/components/layout/LoggedInStandaloneShell";
import { PromotionDetailPageContent } from "@/app/components/promotions/PromotionDetailPageContent";
import { useT } from "@/lib/i18n/I18nProvider";

/** หน้ารายละเอียดโปรโมชั่น (/promotions/[id]) */
export default function PromotionDetailPage() {
  const t = useT("promotions");
  const params = useParams<{ id: string }>();
  return (
    <LoggedInStandaloneShell
      title={t("detail.title")}
      breadcrumbLabel={t("detail.title")}
      backHref="/promotions"
      activeCat="home"
    >
      <PromotionDetailPageContent id={decodeURIComponent(params.id)} />
    </LoggedInStandaloneShell>
  );
}
