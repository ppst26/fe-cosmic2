"use client";

import { useState } from "react";
import { Check, Crown, Moon, Sun, X } from "lucide-react";
import { useMemberDialog } from "@/app/hooks/useMemberDialog";
import { useLocale, usePathname } from "@/lib/i18n/navigation";
import { useTheme } from "@/lib/theme";
import { THEMES } from "@/lib/themes";
import { usePresence } from "@/lib/usePresence";

interface ThemeCustomizerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ThemeCustomizerModal({ isOpen, onClose }: ThemeCustomizerModalProps) {
  const home = usePathname() === "/";
  const en = useLocale() === "en";
  const presence = usePresence(isOpen);
  if (home ? !presence.render : !isOpen) return null;

  const title = home ? "Cosmic Theme" : en ? "Choose theme" : "เลือกธีมสี";
  return (
    <div
      data-presence={presence.state}
      className={`fixed inset-0 z-[105] flex justify-center bg-[var(--dialog-overlay-bg)] ${
        home ? "items-center p-4 animate-fade-in" : "items-end md:items-center"
      }`}
      onClick={onClose}
    >
      <ThemePanel title={title} home={home} onClose={onClose}>
        <ThemeSwatches onClose={onClose} />
      </ThemePanel>
    </div>
  );
}

function ThemeSwatches({ onClose }: { onClose: () => void }) {
  const en = useLocale() === "en";
  const { theme, setTheme } = useTheme();
  const [dark, setDark] = useState(() => THEMES.find((item) => item.key === theme)?.isDark ?? true);
  return (
    <>
      <div className="mb-4 flex gap-1 rounded-xl bg-[var(--bg-surface-2)] p-1">
        {[true, false].map((mode) => {
          const Icon = mode ? Moon : Sun;
          return (
            <button
              type="button"
              key={String(mode)}
              aria-pressed={mode === dark}
              onClick={() => setDark(mode)}
              className="flex h-10 flex-1 items-center justify-center gap-2 rounded-lg text-sm font-bold"
              style={mode === dark ? { background: "var(--primary-gradient)", color: "var(--primary-text)" } : undefined}
            >
              <Icon size={16} aria-hidden="true" />
              {mode ? (en ? "Dark" : "โทนเข้ม") : (en ? "Light" : "โทนอ่อน")}
            </button>
          );
        })}
      </div>
      <div className="grid grid-cols-2 gap-2 min-[360px]:grid-cols-3 sm:gap-3">
        {THEMES.filter((option) => option.isDark === dark).map((option) => {
          const selected = option.key === theme;
          return (
            <button
              key={option.key}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                setTheme(option.key);
                onClose();
              }}
              className={`relative min-w-0 overflow-hidden rounded-[var(--radius-control)] text-left transition-shadow ${
                selected ? "ring-2 ring-[var(--accent-primary)]" : "ring-1 ring-[var(--border-default)] hover:ring-[var(--accent-primary)]"
              }`}
              style={{ backgroundColor: option.bgColor, color: option.isDark ? "#f6f7f8" : "#302619" }}
            >
              <span aria-hidden="true" className="flex h-8 sm:h-10">
                {option.colors.map((color) => <span key={color} className="flex-1" style={{ backgroundColor: color }} />)}
              </span>
              <span className="flex items-center justify-between gap-0.5 px-1.5 py-2 text-xs font-bold sm:px-2.5 sm:py-3 sm:text-sm">
                {option.name}
                {selected && <Check className="size-3.5 shrink-0 sm:size-4" aria-hidden="true" />}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}

function ThemePanel({ title, home, onClose, children }: {
  title: string;
  home: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const panel = useMemberDialog(true, onClose);
  const en = useLocale() === "en";
  return (
    <div
      ref={panel}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(event) => event.stopPropagation()}
      className={`m-dialog-panel max-h-[92dvh] w-full max-w-[500px] overflow-y-auto p-5 text-[var(--text-primary)] md:p-6 ${
        home ? "rounded-3xl" : "m-sheet-up rounded-t-[var(--radius-panel)] md:rounded-[var(--radius-panel)]"
      }`}
    >
      <header className="mb-5 flex items-center gap-2 border-b border-[var(--surface-border)] pb-4">
        <Crown className="text-[var(--accent-primary)]" size={20} aria-hidden="true" />
        <h2 className="text-lg font-bold">{title}</h2>
        <button type="button" onClick={onClose} aria-label={en ? "Close" : "ปิด"}
          className="ml-auto grid size-9 place-items-center rounded-full bg-[var(--bg-surface-2)]">
          <X size={18} />
        </button>
      </header>
      {children}
    </div>
  );
}
