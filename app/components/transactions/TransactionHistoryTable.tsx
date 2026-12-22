"use client";

import React from "react";
import { usePendingTransaction } from "@/context/PendingTransactionContext";
import { useT } from "@/lib/i18n/I18nProvider";
import { useLocale, usePathname } from "@/lib/i18n/navigation";
import type { Locale } from "@/lib/i18n/config";
import type { MessageKey } from "@/lib/i18n/messages";
import { intlDateLocale } from "@/app/lib/transactionDateUtils";
import type { BetRowType, TransactionItem, TransactionKind, TransactionStatus } from "@/app/types/transaction";

type TxT = (key: MessageKey<"transactions">) => string;

function formatDateOnly(iso: string | null | undefined, locale: Locale): string {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat(intlDateLocale(locale), {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

function formatTimeOnly(iso: string | null | undefined, locale: Locale): string {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat(intlDateLocale(locale), {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);
}

function formatDateTime(iso: string | null | undefined, locale: Locale): string {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat(intlDateLocale(locale), {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function formatAmount(value: number): string {
  return new Intl.NumberFormat("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function statusLabel(status: TransactionStatus, t: TxT): string {
  return t(`status.${status}`);
}

function statusClass(status: TransactionStatus): string {
  switch (status) {
    case "completed":
      return "text-semantic-success";
    case "pending":
      return "text-semantic-warning";
    case "failed":
      return "text-semantic-danger";
  }
}

function betTypeLabel(type: BetRowType | undefined, t: TxT): string {
  if (type === "result" || type === "bet") return t(`betType.${type}`);
  return "—";
}

type Column = { key: string; labelKey: MessageKey<"transactions">; render: (item: TransactionItem) => React.ReactNode };

function columnsForKind(kind: TransactionKind, t: TxT, locale: Locale): Column[] {
  if (kind === "withdraw") {
    return [
      {
        key: "amount",
        labelKey: "columns.amount",
        render: (item) => (
          <span className="font-medium tabular-nums text-[var(--success)]">
            {formatAmount(item.amount)} ฿
          </span>
        ),
      },
      { key: "channel", labelKey: "columns.channel", render: (item) => item.channel ?? "—" },
      {
        key: "account",
        labelKey: "columns.account",
        render: (item) => (
          <span className="whitespace-nowrap tabular-nums">{item.accountLabel ?? "—"}</span>
        ),
      },
      {
        key: "created",
        labelKey: "columns.createdAt",
        render: (item) => (
          <span className="whitespace-nowrap tabular-nums">{formatDateTime(item.createdAt, locale)}</span>
        ),
      },
      {
        key: "status",
        labelKey: "columns.status",
        render: (item) => (
          <span className={`font-medium ${statusClass(item.status)}`}>{statusLabel(item.status, t)}</span>
        ),
      },
    ];
  }

  if (kind === "deposit") {
    return [
      { key: "detail", labelKey: "columns.detail", render: (item) => item.title },
      {
        key: "created",
        labelKey: "columns.createdAt",
        render: (item) => (
          <span className="whitespace-nowrap tabular-nums">{formatDateTime(item.createdAt, locale)}</span>
        ),
      },
      {
        key: "status",
        labelKey: "columns.status",
        render: (item) => (
          <span className={`font-medium ${statusClass(item.status)}`}>{statusLabel(item.status, t)}</span>
        ),
      },
      {
        key: "completed",
        labelKey: "columns.completedAt",
        render: (item) => (
          <span className="whitespace-nowrap tabular-nums">{formatDateTime(item.completedAt, locale)}</span>
        ),
      },
    ];
  }

  if (kind === "promotion") {
    return [
      {
        key: "name",
        labelKey: "columns.promotionName",
        render: (item) => item.promotionName ?? item.title,
      },
      {
        key: "playStart",
        labelKey: "columns.playStart",
        render: (item) => (
          <span className="whitespace-nowrap tabular-nums">{formatDateOnly(item.playStartAt, locale)}</span>
        ),
      },
      {
        key: "playEnd",
        labelKey: "columns.playEnd",
        render: (item) => (
          <span className="whitespace-nowrap tabular-nums">{formatDateOnly(item.playEndAt, locale)}</span>
        ),
      },
      {
        key: "freeSpins",
        labelKey: "columns.freeSpins",
        render: (item) => (
          <span className="tabular-nums">{item.freeSpins != null ? item.freeSpins : "—"}</span>
        ),
      },
      {
        key: "perRound",
        labelKey: "columns.perRound",
        render: (item) => (
          <span className="tabular-nums">
            {item.amountPerRound != null ? formatAmount(item.amountPerRound) : "—"}
          </span>
        ),
      },
      {
        key: "provider",
        labelKey: "columns.provider",
        render: (item) => item.gameProvider ?? "—",
      },
      {
        key: "game",
        labelKey: "columns.gameName",
        render: (item) => item.gameName ?? "—",
      },
      {
        key: "expires",
        labelKey: "columns.expiresWithin",
        render: (item) => item.expiresWithinLabel ?? "—",
      },
      {
        key: "status",
        labelKey: "columns.status",
        render: (item) => (
          <span className={`font-medium ${statusClass(item.status)}`}>{statusLabel(item.status, t)}</span>
        ),
      },
    ];
  }

  if (kind === "bet") {
    return [
      {
        key: "game",
        labelKey: "columns.game",
        render: (item) => item.gameName ?? item.title,
      },
      {
        key: "date",
        labelKey: "columns.date",
        render: (item) => (
          <span className="whitespace-nowrap tabular-nums">{formatDateOnly(item.createdAt, locale)}</span>
        ),
      },
      {
        key: "time",
        labelKey: "columns.time",
        render: (item) => (
          <span className="whitespace-nowrap tabular-nums">{formatTimeOnly(item.createdAt, locale)}</span>
        ),
      },
      {
        key: "type",
        labelKey: "columns.type",
        render: (item) => betTypeLabel(item.betRowType, t),
      },
      {
        key: "amount",
        labelKey: "columns.betAmount",
        render: (item) => (
          <span className="font-medium tabular-nums">{formatAmount(item.amount)}</span>
        ),
      },
      {
        key: "open",
        labelKey: "columns.openingBalance",
        render: (item) => (
          <span className="tabular-nums">
            {item.openingBalance != null ? formatAmount(item.openingBalance) : "—"}
          </span>
        ),
      },
      {
        key: "close",
        labelKey: "columns.closingBalance",
        render: (item) => (
          <span className="tabular-nums">
            {item.closingBalance != null ? formatAmount(item.closingBalance) : "—"}
          </span>
        ),
      },
    ];
  }

  return [];
}

function minWidthForKind(kind: TransactionKind): string {
  if (kind === "promotion") return "min-w-[720px]";
  if (kind === "bet") return "min-w-[640px]";
  return "min-w-[520px]";
}

/**
 * ตารางประวัติธุรกรรม — คอลัมน์ตามประเภทแท็บ
 */
export function TransactionHistoryTable({
  kind,
  items,
}: {
  kind: TransactionKind;
  items: TransactionItem[];
}) {
  const t = useT("transactions");
  const locale = useLocale();
  const feature = usePathname() !== "/";
  const { showPendingDeposit, showPendingWithdraw } = usePendingTransaction();
  const columns = feature && (kind === "deposit" || kind === "withdraw")
    ? columnsForKind("withdraw", t, locale)
        .filter(column => column.key !== "account")
        .map(column => column.key === "amount" ? {
          ...column, render: (item: TransactionItem) => <span className="whitespace-nowrap font-medium tabular-nums">฿ {formatAmount(item.amount)}</span>,
        } : column)
    : columnsForKind(kind, t, locale);

  return (
    <div className="tx-history-table-wrap">
      <div className="tx-history-table__scroll">
        <table className={`tx-history-table ${minWidthForKind(kind)}`}>
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key}>{t(col.labelKey)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan={columns.length}>
                  <p className="tx-history-empty">{t("empty")}</p>
                </td>
              </tr>
            ) : (
              items.map((item) => (
                <tr key={item.id}>
                  {columns.map((col) => (
                    <td key={col.key}>
                      {feature && col.key === "status" && item.status === "pending" &&
                        item.reference.startsWith("MOCK-") && (item.kind === "deposit" || item.kind === "withdraw")
                        ? <button type="button" className="underline underline-offset-4"
                            onClick={() => (item.kind === "deposit" ? showPendingDeposit : showPendingWithdraw)(item.amount, item)}>
                            {col.render(item)}
                          </button>
                        : col.render(item)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
