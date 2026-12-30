"use client";

import { usePathname } from "@/lib/i18n/navigation";
import { useMemberDialog } from "@/app/hooks/useMemberDialog";
import React, { useId } from "react";
import { X } from "lucide-react";
import { usePresence } from "@/lib/usePresence";
import { useT } from "@/lib/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { useBottomNavSuppress } from "@/context/BottomNavUIContext";

interface OverlayPanelProps {
  open: boolean;
  onClose: () => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** class ความกว้าง/สูงของ panel บน desktop (md+) */
  panelClassName?: string;
  /** z-index ของ backdrop */
  zClassName?: string;
  closeAriaLabel?: string;
  /** มือถือ: panel เลื่อนขึ้นจากล่าง (bottom sheet) แทน pop */
  slideUp?: boolean;
  children: React.ReactNode;
}

/**
 * Shell กลางสำหรับ sheet / modal ธีม black-purple — มือถือเป็น bottom sheet · md+ เป็น modal กลางจอ
 * ใช้ m-dialog-panel + usePresence เหมือน WalletConfirmDialog / LoginModal
 */
export function OverlayPanel({
  open,
  onClose,
  title,
  description,
  panelClassName,
  zClassName = "z-[90]",
  closeAriaLabel,
  slideUp = false,
  children,
}: OverlayPanelProps) {
  const feature = usePathname() !== "/";
  const tc = useT("common");
  const titleId = useId();
  const descId = useId();
  const presence = usePresence(open);
  useBottomNavSuppress(open);

  const panel = useMemberDialog(open, onClose);

  if (!presence.render) return null;

  return (
    <div
      data-presence={presence.state}
      className={cn(
        "fixed inset-0 flex items-end justify-center bg-black/75 animate-fade-in select-none md:items-center md:p-4",
        zClassName,
      )}
      role="presentation"
      onClick={onClose}
    >
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descId : undefined}
        className={cn(
          slideUp && "m-sheet-up",
          "m-dialog-panel relative flex min-h-[min(52dvh,420px)] w-full flex-col rounded-t-[24px] px-4 pb-[max(1.25rem,env(safe-area-inset-bottom,0px))] pt-4 text-white md:min-h-0 md:max-h-[min(90dvh,800px)] md:max-w-[440px] md:rounded-[24px] md:px-6 md:pb-6",
          feature ? "max-h-[88dvh]" : "max-h-[min(92dvh,720px)]",
          panelClassName,
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {feature && <div aria-hidden className="mx-auto mb-3 h-1 w-10 shrink-0 rounded-full bg-[var(--border-default)] md:hidden" />}
        <div className="mb-3 flex shrink-0 items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 id={titleId} className="text-lg font-black text-white md:text-xl">
              {title}
            </h2>
            {description ? (
              <p id={descId} className="mt-0.5 text-xs text-zinc-400">
                {description}
              </p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeAriaLabel ?? tc("close")}
            className="member-dialog-close flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-[var(--bg-surface-2)] text-zinc-400 transition-colors hover:bg-[var(--surface-4)] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain px-0.5 pt-1 pb-0.5">
          {children}
        </div>
      </div>
    </div>
  );
}
