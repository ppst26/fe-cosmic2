"use client";

import React from "react";
import Image from "next/image";
import { usePathname, useRouter } from "@/lib/i18n/navigation";
import { useDeposit } from "@/context/DepositContext";
import { cn } from "@/lib/utils";
import { BOTTOM_NAV_ICON } from "@/lib/menuIconGold";

export type NavId = "deposit" | "withdraw" | "menu" | "cashback" | "contact";

export interface BottomNavProps {
  active?: NavId | null;
  onAction?: (id: NavId) => void;
  menuOpen?: boolean;
  onMenuClick?: () => void;
  onContactClick?: () => void;
  showSpacer?: boolean;
}

/** ลำดับ: ฝาก · ถอน · เมนู (กลาง) · คืนยอด · ติดต่อ */
const NAV_ITEMS: { id: NavId; label: string }[] = [
  { id: "deposit", label: "ฝาก" },
  { id: "withdraw", label: "ถอน" },
  { id: "menu", label: "เมนู" },
  { id: "cashback", label: "คืนยอด" },
  { id: "contact", label: "ติดต่อ" },
];

function NavGoldIcon({ id, className }: { id: NavId; className?: string }) {
  return (
    <span className={cn("relative h-5 w-5 shrink-0", className)} aria-hidden="true">
      <Image src={BOTTOM_NAV_ICON[id]} alt="" fill sizes="20px" className="object-contain" />
    </span>
  );
}

function SideNavButton({
  id,
  label,
  selected,
  onClick,
}: {
  id: NavId;
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex min-h-[44px] min-w-0 flex-1 flex-col items-center justify-center gap-0.5 px-0.5 pb-1.5 pt-1 transition-all duration-200 active:scale-95 border-0 cursor-pointer bg-transparent",
        selected
          ? "text-zinc-300"
          : "text-zinc-500 hover:text-zinc-300",
      )}
      aria-current={selected ? "page" : undefined}
    >
      <span
        className={cn(
          "flex flex-col items-center justify-center gap-1 rounded-xl px-2 py-1 transition-[transform,color,background-color] duration-200 ease-out",
          selected && "m-pop-soft -translate-y-0.5 border-b-2 border-zinc-500 bg-[#18212c] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]",
        )}
      >
        <NavGoldIcon id={id} />
        <span className="whitespace-nowrap text-[10px] font-semibold leading-none">{label}</span>
      </span>
    </button>
  );
}

function CenterMenuButton({
  label,
  open,
  onClick,
}: {
  label: string;
  open: boolean;
  onClick: () => void;
}) {
  return (
    <div className="relative flex flex-col items-center justify-end pb-1">
      <button
        type="button"
        onClick={onClick}
        className={cn(
          "m-glow-pulse relative z-20 -mt-6 flex h-[50px] w-[50px] items-center justify-center rounded-full border-0 cursor-pointer transition-transform active:scale-95",
          "bg-[var(--surface-gold)]",
          "shadow-[var(--shadow-gold-strong),0_0_0_3px_var(--surface-0),inset_0_2px_4px_rgba(255,255,255,0.45)]",
          open && "ring-2 ring-[var(--border-gold)] ring-offset-2 ring-offset-[var(--surface-0)]",
        )}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={label}
      >
        <span
          className="relative flex h-[38px] w-[38px] items-center justify-center rounded-full bg-gradient-to-br from-[#1d2733] to-[#0b121b] shadow-inner"
          aria-hidden="true"
        >
          <span className="relative h-7 w-7">
            <Image
              src={BOTTOM_NAV_ICON.menu}
              alt=""
              fill
              sizes="28px"
              className="object-contain"
            />
          </span>
        </span>
      </button>
      <span className={cn("mt-0.5 text-[10px] font-semibold leading-none", open ? "text-white" : "text-zinc-300")}>
        {label}
      </span>
    </div>
  );
}

/**
 * Bottom navigation — มือถือ · รอยเว้ากลาง + ปุ่มเมนูลอย
 */
export function BottomNav({
  active,
  onAction,
  menuOpen = false,
  onMenuClick,
  onContactClick,
  showSpacer = false,
}: BottomNavProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { openDeposit, openWithdraw } = useDeposit();

  const resolvedActive =
    active !== undefined
      ? active
      : pathname.startsWith("/cashback")
        ? "cashback"
        : null;

  const handleAction = (id: NavId) => {
    onAction?.(id);

    switch (id) {
      case "deposit":
        openDeposit();
        break;
      case "withdraw":
        openWithdraw();
        break;
      case "menu":
        onMenuClick?.();
        break;
      case "cashback":
        if (pathname !== "/cashback") router.push("/cashback");
        break;
      case "contact":
        if (onContactClick) {
          onContactClick();
        } else {
          alert("เชื่อมต่อฝ่ายบริการลูกค้า 24 ชั่วโมง");
        }
        break;
    }
  };

  const barHeight = "calc(64px + env(safe-area-inset-bottom, 0px))";
  const spacerHeight = "calc(80px + env(safe-area-inset-bottom, 0px))";

  return (
    <>
      {showSpacer && <div className="lg:hidden" style={{ height: spacerHeight }} aria-hidden="true" />}

      <nav
        className="fixed bottom-0 left-0 right-0 z-[80] lg:hidden pointer-events-none"
        style={{ height: barHeight }}
        aria-label="เมนูหลัก"
      >
        {/* พื้นหลัง + รอยเว้าโค้งกลาง */}
        <div className="pointer-events-auto absolute inset-x-0 bottom-0 top-0">
          <svg
            className="absolute -top-[14px] left-0 w-full h-[22px] text-[var(--surface-2)]"
            viewBox="0 0 400 22"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M0,22 L0,10 C60,10 130,10 168,10 Q200,-2 232,10 C270,10 340,10 400,10 L400,22 Z"
            />
          </svg>

          <div className="mobile-chrome-surface mobile-chrome-surface--bottom absolute inset-0 rounded-t-[22px]" />

          <div
            className="relative grid h-[64px] grid-cols-5 items-end"
            style={{
              paddingBottom: "env(safe-area-inset-bottom, 0px)",
              paddingInline:
                "max(4px, env(safe-area-inset-left, 0px)) max(4px, env(safe-area-inset-right, 0px))",
            }}
          >
            {NAV_ITEMS.map(({ id, label }) => {
              if (id === "menu") {
                return (
                  <CenterMenuButton
                    key={id}
                    label={label}
                    open={menuOpen}
                    onClick={() => handleAction("menu")}
                  />
                );
              }

              const selected = resolvedActive === id;

              return (
                <SideNavButton
                  key={id}
                  id={id}
                  label={label}
                  selected={selected}
                  onClick={() => handleAction(id)}
                />
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}

export default BottomNav;
export { BottomNav as FloatingBottomNav };
