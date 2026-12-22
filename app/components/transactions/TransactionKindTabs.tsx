"use client";

import { usePathname } from "@/lib/i18n/navigation";
import { useMemo } from "react";
import type { TransactionKind, TransactionKindTab } from "@/app/types/transaction";
import { CosmicLineTabs } from "../ui/CosmicLineTabs";
import { useT } from "@/lib/i18n/I18nProvider";

interface TransactionKindTabsProps {
  tabs: TransactionKindTab[];
  activeKind: TransactionKind;
  onSelect: (kind: TransactionKind) => void;
}

/**
 * แท็บฝาก / ถอน / โปรโมชัน / เดิมพัน — line underline (TransactionsPageContent)
 */
export function TransactionKindTabs({ tabs, activeKind, onSelect }: TransactionKindTabsProps) {
  const t = useT("transactions");
  const feature = usePathname() !== "/";
  const items = useMemo(() => tabs
    .filter(tab => !feature || tab.id === "deposit" || tab.id === "withdraw" || activeKind === tab.id)
    .map(tab => ({ id: tab.id, label: t(tab.labelKey) })), [tabs, t, feature, activeKind]);
  return (
    <CosmicLineTabs
      tabs={items}
      activeId={activeKind}
      onSelect={onSelect}
      ariaLabel={t("kindTabs.aria")}
      columns={items.length === 2 ? 2 : items.length === 3 ? 3 : 4}
    />
  );
}
