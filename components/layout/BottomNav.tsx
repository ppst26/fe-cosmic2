"use client";

import React, { type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useDeposit } from "@/context/DepositContext";
import { cn } from "@/lib/utils";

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

function NavIcon({ id }: { id: NavId }) {
  const shapes: Record<NavId, ReactNode> = {
    deposit: (
      <>
        <path d="M12 3v13m-5-5 5 5 5-5" />
        <path d="M4 14v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
      </>
    ),
    withdraw: (
      <>
        <path d="M12 16V3m-5 5 5-5 5 5" />
        <path d="M4 14v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
      </>
    ),
    menu: (
      <>
        <path d="M5 7h14M5 12h14M5 17h14" />
      </>
    ),
    cashback: (
      <>
        <path d="M3 10a9 9 0 1 1 1.5 7" />
        <path d="M3 4v6h6" />
      </>
    ),
    contact: (
      <>
        <path d="M4 14v-3a8 8 0 0 1 16 0v6a4 4 0 0 1-4 4h-2" />
        <rect x="2" y="11" width="4" height="7" rx="2" />
        <rect x="18" y="11" width="4" height="7" rx="2" />
        <path d="M11 21h3" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-[22px] w-[22px]"
      aria-hidden="true"
    >
      {shapes[id]}
    </svg>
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
        "flex min-h-[44px] min-w-0 flex-1 flex-col items-center justify-center gap-0.5 px-1 pb-2 pt-1.5 transition-all duration-200 active:scale-95 border-0 cursor-pointer bg-transparent",
        selected
          ? "text-amber-400"
          : "text-zinc-500 hover:text-zinc-300",
      )}
      aria-current={selected ? "page" : undefined}
    >
      <span
        className={cn(
          "flex flex-col items-center justify-center gap-1 rounded-2xl px-2.5 py-1.5 transition-[transform,color,background-color] duration-200 ease-out",
          selected && "m-pop-soft -translate-y-0.5 bg-[#1b1b1b] border-b-2 border-amber-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]",
        )}
      >
        <NavIcon id={id} />
        <span className="whitespace-nowrap text-[11px] font-bold leading-none">{label}</span>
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
    <div className="relative flex flex-col items-center justify-end pb-1.5">
      <button
        type="button"
        onClick={onClick}
        className={cn(
          "m-glow-pulse relative z-20 -mt-7 flex h-[58px] w-[58px] items-center justify-center rounded-full border-0 cursor-pointer transition-transform active:scale-95",
          "bg-[var(--surface-gold)]",
          "shadow-[var(--shadow-gold-strong),0_0_0_3px_var(--surface-0),inset_0_2px_4px_rgba(255,255,255,0.45)]",
          open && "ring-2 ring-[var(--border-gold)] ring-offset-2 ring-offset-[var(--surface-0)]",
        )}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={label}
      >
        <span
          className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#282828] to-[#101010] text-amber-300 shadow-inner"
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
            <path d="M5 6a2 2 0 0 1 2-2h2v4H5V6zm0 6h4v4H7a2 2 0 0 1-2-2v-2zm10-8h2a2 2 0 0 1 2 2v2h-4V4zM15 12h4v2a2 2 0 0 1-2 2h-2v-4z" />
          </svg>
        </span>
      </button>
      <span className={cn("mt-1 text-[11px] font-bold leading-none", open ? "text-white" : "text-zinc-300")}>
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

  const barHeight = "calc(76px + env(safe-area-inset-bottom, 0px))";
  const spacerHeight = "calc(92px + env(safe-area-inset-bottom, 0px))";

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
            className="absolute -top-[14px] left-0 w-full h-[22px] text-[#141414]"
            viewBox="0 0 400 22"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M0,22 L0,10 C60,10 130,10 168,10 Q200,-2 232,10 C270,10 340,10 400,10 L400,22 Z"
            />
          </svg>

          <div
            className="absolute inset-0 rounded-t-[22px] border-t border-white/[0.08]"
            style={{
              background: "linear-gradient(180deg, var(--surface-2) 0%, var(--surface-1) 48%, var(--surface-0) 100%)",
              boxShadow: "0 -8px 32px rgba(0,0,0, 0.55), 0 -1px 0 var(--border-gold-soft)",
            }}
          />

          <div
            className="relative grid h-[76px] grid-cols-5 items-end"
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
