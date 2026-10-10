"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n/I18nProvider";

/**
 * เลขหน้าตารางธุรกรรม — ใช้กับแท็บเดิมพัน
 */
export function TransactionHistoryPagination({
  page,
  totalPages,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  const t = useT("transactions");
  const tc = useT("common");
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav
      className="tx-history-pagination flex items-center justify-center gap-1.5 pt-2"
      aria-label={t("paginationAria")}
    >
      <PaginationBtn
        label={tc("pagination.prev")}
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        ‹
      </PaginationBtn>
      {pages.map((num) => (
        <PaginationBtn
          key={num}
          label={tc("pagination.page", { page: num })}
          active={num === page}
          onClick={() => onPageChange(num)}
        >
          {num}
        </PaginationBtn>
      ))}
      <PaginationBtn
        label={tc("pagination.next")}
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        ›
      </PaginationBtn>
    </nav>
  );
}

function PaginationBtn({
  children,
  label,
  active = false,
  disabled = false,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-current={active ? "page" : undefined}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "cosmic-choice-btn flex h-8 min-w-8 items-center justify-center px-2 text-xs disabled:cursor-not-allowed disabled:opacity-40",
        active && "is-active",
      )}
    >
      {children}
    </button>
  );
}
