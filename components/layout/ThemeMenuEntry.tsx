"use client";

import { Palette } from "lucide-react";
import { useMenuUI } from "@/context/MenuUIContext";
import { useLocale } from "@/lib/i18n/navigation";

export function ThemeMenuEntry({ onClose }: { onClose: () => void }) {
  const { openTheme } = useMenuUI();
  const locale = useLocale();

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      className="theme-menu-entry flex min-h-11 w-full items-center gap-2 rounded-[var(--radius-control)] px-3 text-sm font-bold"
      onClick={() => {
        onClose();
        openTheme();
      }}
    >
      <Palette size={20} aria-hidden="true" />
      {locale === "en" ? "Choose theme" : "เลือกธีมสี"}
    </button>
  );
}
