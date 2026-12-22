"use client";

import { useMemberDialog } from "@/app/hooks/useMemberDialog";
import { useLocale, usePathname } from "@/lib/i18n/navigation";
import { usePresence } from "@/lib/usePresence";
import React, { useEffect } from "react";
import { signUpCoverToneClass, type SignUpCoverTone } from "@/data/signupMockData";

interface SignUpPickerSheetProps {
  isOpen: boolean;
  onClose: () => void;
  ariaLabel: string;
  children: React.ReactNode;
}

export function SignUpPickerSheet({
  isOpen,
  onClose,
  ariaLabel,
  children,
}: SignUpPickerSheetProps) {
  const en = useLocale() === "en";
  const feature = usePathname() !== "/";
  const panel = useMemberDialog(feature && isOpen, onClose);
  useEffect(() => {
    if (!isOpen || feature) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [feature, isOpen, onClose]);

  const presence = usePresence(isOpen);
  if (!presence.render) return null;

  return (
    <div data-presence={presence.state} className="absolute inset-0 z-30 flex flex-col justify-end pointer-events-auto sm:items-center sm:justify-center sm:p-4">
      <button
        type="button"
        className="absolute inset-0 bg-black/70 animate-fade-in"
        aria-label="ปิดตัวเลือก"
        onClick={onClose}
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        className="cosmic-mobile-sheet cosmic-modal-shell animate-slide-up relative z-10 flex max-h-[min(72dvh,520px)] w-full flex-col overflow-hidden rounded-t-3xl pb-[max(1rem,env(safe-area-inset-bottom))] sm:max-h-[min(70dvh,420px)] sm:max-w-sm sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 justify-center pt-3 pb-2 sm:hidden">
          <span className="h-1 w-10 rounded-full bg-purple-500/40" aria-hidden="true" />
        </div>
        {feature && <header className="flex items-center justify-between px-4 py-3"><h2 className="text-lg font-bold">{ariaLabel}</h2><button type="button" className="size-9 rounded-full bg-[var(--bg-surface-2)]" aria-label={en ? "Close" : "ปิด"} onClick={onClose}>✕</button></header>}
        <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {children}
        </div>
      </div>
    </div>
  );
}

export function SignUpPickerGridItem({
  label,
  coverTone,
  selected,
  onSelect,
}: {
  label: string;
  coverTone: SignUpCoverTone;
  selected?: boolean;
  onSelect: () => void;
}) {
  const shortLabel = label.length <= 6 ? label : label.slice(0, 4);

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl bg-[var(--bg-app)] p-2 transition hover:bg-[var(--bg-surface-2)] ${
        selected ? "ring-2 ring-purple-500 " : ""
      }`}
    >
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold uppercase text-white ${signUpCoverToneClass(coverTone)}`}
      >
        {shortLabel.slice(0, 3)}
      </span>
      <span className="line-clamp-2 text-center text-[10px] font-medium leading-snug text-zinc-400">
        {label}
      </span>
    </button>
  );
}
