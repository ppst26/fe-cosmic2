"use client";

import { useCosmicDesign } from "@/lib/theme";
import { Wallet, Banknote, LayoutGrid, Coins, Headset } from "lucide-react";
import React from "react";
import Image from "next/image";
import { useLocale, usePathname, useRouter } from "@/lib/i18n/navigation";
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
    <span className={cn("relative h-[22px] w-[22px] shrink-0", className)} aria-hidden="true">
      <Image src={BOTTOM_NAV_ICON[id]} alt="" fill sizes="22px" className="object-contain" />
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
        "relative flex h-full min-w-0 flex-1 flex-col items-center justify-center gap-1 border-0 bg-transparent px-1 pt-1 cursor-pointer",
        "transition-colors duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--border-gold)]",
        selected ? "text-white" : "text-zinc-200 hover:text-white",
      )}
      aria-current={selected ? "page" : undefined}
    >
      {/* แถบบอกหน้าปัจจุบัน */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute left-1/2 top-0 h-[3px] -translate-x-1/2 rounded-b-full bg-[var(--border-gold)] transition-all duration-200",
          selected ? "w-8 opacity-100" : "w-0 opacity-0",
        )}
      />
      <NavGoldIcon
        id={id}
        className={cn("transition-[transform,opacity] duration-200", "drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)]",
          selected ? "scale-110" : "opacity-100")}
      />
      <span className="whitespace-nowrap text-[12px] font-bold leading-none">{label}</span>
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
    <div className="relative flex h-full flex-col items-center justify-end gap-1 pb-2">
      <button
        type="button"
        onClick={onClick}
        className={cn(
          "m-glow-pulse relative z-20 -mt-6 flex h-[50px] w-[50px] items-center justify-center rounded-full border-0 cursor-pointer transition-transform active:scale-95",
          "bg-[var(--surface-gold)]",
          "shadow-[var(--shadow-gold-strong),0_0_0_4px_var(--surface-0),inset_0_2px_4px_rgba(255,255,255,0.45)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-0)]",
          open && "ring-2 ring-[var(--border-gold)] ring-offset-2 ring-offset-[var(--surface-0)]",
        )}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={label}
      >
        <span
          className="relative flex h-[40px] w-[40px] items-center justify-center rounded-full bg-gradient-to-br from-[var(--surface-4)] to-[var(--bg-nav)] shadow-inner"
          aria-hidden="true"
        >
          <span className="relative h-6 w-6">
            <Image src={BOTTOM_NAV_ICON.menu} alt="" fill sizes="24px" className="object-contain" />
          </span>
        </span>
      </button>
      <span className={cn("text-[12px] font-bold leading-none", open ? "text-white" : "text-zinc-100")}>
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

  const cosmic = useCosmicDesign();
  const en = useLocale() === "en";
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
        } else if (cosmic) {
          window.dispatchEvent(new Event("member-support"));
        } else {
          alert("เชื่อมต่อฝ่ายบริการลูกค้า 24 ชั่วโมง");
        }
        break;
    }
  };

  const barHeight = "calc(64px + env(safe-area-inset-bottom, 0px))";
  const spacerHeight = "calc(72px + env(safe-area-inset-bottom, 0px))";

  return (
    <>
      {cosmic ? <>
        {showSpacer && <div className="lg:hidden" style={{height:spacerHeight}}/>}
        <nav className="cm2 cm2-dock lg:hidden"><div className="bottom flex">
          {NAV_ITEMS.map(({id,label}) => {
            const Icon = {deposit:Wallet,withdraw:Banknote,menu:LayoutGrid,cashback:Coins,contact:Headset}[id];
            return <button key={id} onClick={() => handleAction(id)}><Icon size={21}/>{en ? {deposit:"Deposit",withdraw:"Withdraw",menu:"Menu",cashback:"Cashback",contact:"Contact"}[id] : label}</button>;
          })}
        </div></nav>
      </> : <>
      {showSpacer && <div className="lg:hidden" style={{ height: spacerHeight }} aria-hidden="true" />}

      <nav
        className="fixed bottom-0 left-0 right-0 z-[80] lg:hidden pointer-events-none"
        style={{ height: barHeight }}
        aria-label="เมนูหลัก"
      >
        {/* พื้นหลังชั้นเดียว */}
        <div className="theme-brand-surface pointer-events-auto absolute inset-x-0 bottom-0 top-0">
          <div className="mobile-chrome-surface mobile-chrome-surface--bottom absolute inset-0" />

          <div
            className="relative grid h-[64px] grid-cols-5 items-stretch"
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
      </>}
    </>
  );
}

export default BottomNav;
export { BottomNav as FloatingBottomNav };
