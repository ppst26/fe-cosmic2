"use client";

import { ThemeMenuEntry } from "@/components/layout/ThemeMenuEntry";
import { usePresence } from "@/lib/usePresence";
import React from "react";
import { useMemberDialog } from "@/app/hooks/useMemberDialog";
import Image from "next/image";
import { useDesktopHubModal } from "@/app/components/hub/DesktopHubModalProvider";
import { HubNavLink } from "@/app/components/hub/HubNavLink";
import Link from "@/lib/i18n/navigation";
import { useRouter } from "@/lib/i18n/navigation";
import {
  Bell,
  CalendarDays,
  ChevronRight,
  ClipboardList,
  Coins,
  Crown,
  FerrisWheel,
  FileText,
  Gem,
  Gift,
  Package,
  Ticket,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { useAuth } from "@/app/components/auth/AuthProvider";
import { useProfile, useWallet } from "@/app/hooks/api/account";
import { CosmicLogoLink } from "@/components/brand/CosmicLogo";
import { useLogoutConfirm } from "@/app/hooks/useLogoutConfirm";
import { useNotifications } from "@/app/components/notifications/NotificationProvider";
import { useLanguagePicker } from "@/app/components/i18n/LanguagePickerProvider";
import { LocaleFlag } from "@/app/components/i18n/LocaleFlag";
import { useLocale } from "@/lib/i18n/navigation";
import type { Locale } from "@/lib/i18n/config";

import { menuIconGold } from "@/lib/menuIconGold";

export interface MobileMenuDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenLogin?: () => void;
  onOpenRegister?: () => void;
  onOpenDeposit?: () => void;
  onOpenWithdraw?: () => void;
  onOpenCoupon?: () => void;
}

type MobileMenuListItem = {
  id: string;
  title?: string;
  label?: string;
  icon?: string;
  Icon?: LucideIcon;
  /** ธงภาษา (แทน emoji) */
  locale?: Locale;
  href?: string;
  action?: () => void;
};

const MOBILE_MENU_VERTICAL_ROW_CLASS =
  "menu-entry m-pop m-press group flex w-full min-h-12 items-center gap-3 rounded-[var(--radius-control)] px-3 py-2.5 text-left transition-colors cursor-pointer";

/** แถวเมนูบนใน MobileMenuDialog — แยกไฟล์ระดับโมดูลเพื่อลดปัญหา HMR อ้างตัวแปรที่ถูกลบ */
function MobileMenuVerticalRow({
  item,
  animIndex,
  onClose,
}: {
  item: MobileMenuListItem;
  animIndex: number;
  onClose: () => void;
}) {
  const title = item.title ?? item.label ?? "";
  const iconBox = item.icon
    ? (
        <div className="relative h-6 w-6 shrink-0 transition-transform duration-200 group-hover:scale-110 sm:h-7 sm:w-7">
          <Image src={item.icon} alt="" fill sizes="28px" className="object-contain" />
        </div>
      )
    : (
        <span className="text-zinc-400 transition-transform duration-200 group-hover:scale-110">
          {item.Icon ? <item.Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" /> : null}
        </span>
      );

  const inner = (
    <>
      {iconBox}
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <span className="min-w-0 truncate text-[13px] font-semibold leading-snug text-[var(--text-primary)] sm:text-sm">
          {title}
        </span>
      </div>
      <span
        className="flex size-6 shrink-0 items-center justify-center text-[var(--text-secondary)] transition-transform group-hover:translate-x-0.5"
        aria-hidden="true"
      >
        <ChevronRight className="h-3.5 w-3.5" strokeWidth={2.5} />
      </span>
    </>
  );

  if (item.href) {
    return (
      <Link
        href={item.href}
        onClick={onClose}
        className={`${MOBILE_MENU_VERTICAL_ROW_CLASS} no-underline`}
        style={{ ["--i" as string]: animIndex }}
      >
        {inner}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={item.action}
      className={MOBILE_MENU_VERTICAL_ROW_CLASS}
      style={{ ["--i" as string]: animIndex }}
    >
      {inner}
    </button>
  );
}

export function MobileMenuDialog({
  isOpen,
  onClose,
  onOpenLogin,
  onOpenRegister,
  onOpenDeposit,
  onOpenWithdraw,
  onOpenCoupon,
}: MobileMenuDialogProps) {
  const router = useRouter();
  const { openHub } = useDesktopHubModal();
  const { isAuthenticated: isLoggedIn } = useAuth();
  const { openLogoutConfirm, LogoutConfirmDialog } = useLogoutConfirm(onClose);
  const { openNotifications } = useNotifications();
  const { openLanguagePicker } = useLanguagePicker();
  const locale = useLocale();
  const profile = useProfile();
  const wallet = useWallet();

  const presence = usePresence(isOpen);
  const panel = useMemberDialog(isOpen, onClose);
  if (!presence.render) return null;

  // 1. เมนูแนวยาว (Card 1: 5 รายการ)
  const verticalListItems = [
    {
      id: "vip",
      title: "ระดับสมาชิก VIP",
      icon: "/menu-icon/vip.webp",
      Icon: Crown,
      href: "/vip",
      action: () => {
        onClose();
        router.push("/vip");
      },
    },
    {
      id: "commission",
      title: "รายได้คอมมิชชั่น",
      icon: "/menu-icon/cashback.webp",
      Icon: Coins,
      href: "/cashback",
      action: () => {
        onClose();
        router.push("/cashback");
      },
    },
    {
      id: "referral",
      title: "แนะนำเพื่อน",
      icon: "/menu-icon/refferal.webp",
      Icon: Users,
      href: "/referral",
      action: () => {
        onClose();
        router.push("/referral");
      },
    },
    {
      id: "coupon",
      title: "คูปอง",
      icon: "/menu-icon/coupon.webp",
      Icon: Ticket,
      action: () => {
        onClose();
        if (onOpenCoupon) {
          onOpenCoupon();
        } else {
          alert("เปิดหน้ากรอกโค้ดและรับคูปอง");
        }
      },
    },
    {
      id: "shop",
      title: "ร้านค้าเพชร",
      icon: "/menu-icon/diamond.webp",
      Icon: Gem,
      href: "/gems-store",
      action: () => {
        onClose();
        router.push("/gems-store");
      },
    },
  ];

  // 2. เมนูแบบกริด 4 คอลัมน์ (Card 2: 8 รายการ)
  const gridMenuItems = [
    {
      id: "promo",
      label: "โปรโมชั่น",
      icon: "/menu-icon/promotion.webp",
      Icon: Gift,
      action: () => {
        onClose();
        router.push("/promotions");
      },
    },
    {
      id: "activities",
      label: "กิจกรรม",
      icon: "/menu-icon/event.webp",
      Icon: Package,
      action: () => {
        onClose();
        openHub("activities");
      },
    },
    {
      id: "history",
      label: "ประวัติ",
      icon: "/menu-icon/history.webp",
      Icon: ClipboardList,
      href: "/transactions",
      action: () => {
        onClose();
        router.push("/transactions");
      },
    },
    {
      id: "notifications",
      label: "แจ้งเตือน",
      Icon: Bell,
      icon: menuIconGold("notification.avif"),
      action: () => {
        onClose();
        openNotifications();
      },
    },
    {
      id: "checkin",
      label: "เช็คอิน",
      icon: "/menu-icon/checkin.webp",
      Icon: CalendarDays,
      href: "/missions/check-in",
      action: () => {
        onClose();
        router.push("/missions/check-in");
      },
    },
    {
      id: "guide",
      label: "แนะนำการใช้งาน",
      Icon: FileText,
      icon: "/menu-icon/history.webp",
      action: () => alert("เปิดคู่มือการใช้งานและคำถามที่พบบ่อย (FAQ)"),
    },
    {
      id: "wheel",
      label: "วงล้อ",
      Icon: FerrisWheel,
      icon: "/menu-icon/wheel.webp",
      href: "/wheel",
      action: () => {
        onClose();
        router.push("/wheel");
      },
    },
    {
      id: "lang",
      label: "เปลี่ยนภาษา",
      locale,
      action: () => {
        onClose();
        setTimeout(() => openLanguagePicker(), 0);
      },
    },
  ];

  type MenuGridItem = MobileMenuListItem;

  const gridCellClass =
    "menu-shortcut m-pop m-press flex min-w-0 flex-col items-center justify-center gap-2 px-1 py-3 rounded-[var(--radius-control)] transition-colors cursor-pointer group border-0 text-center";

  function renderMenuIcon(item: MenuGridItem, size: "sm" | "md" = "md") {
    const box =
      size === "sm"
        ? "relative h-8 w-8 shrink-0 sm:h-9 sm:w-9"
        : "relative h-9 w-9 shrink-0 sm:h-10 sm:w-10";
    if (item.locale) {
      return (
        <LocaleFlag
          locale={item.locale}
          className={`${size === "sm" ? "h-7 w-7 sm:h-8 sm:w-8" : "h-8 w-8 sm:h-9 sm:w-9"} transition-transform duration-200 group-hover:scale-110`}
        />
      );
    }
    if (item.icon) {
      return (
        <div className={`${box} transition-transform duration-200 group-hover:scale-110`}>
          <Image src={item.icon} alt="" fill sizes="40px" className="object-contain" />
        </div>
      );
    }
    return (
      <span
        className="text-zinc-400 transition-transform duration-200 group-hover:scale-110"
      >
        {item.Icon ? (
          <item.Icon
            className={size === "sm" ? "h-5 w-5 sm:h-6 sm:w-6" : "h-6 w-6 sm:h-7 sm:w-7"}
            aria-hidden="true"
          />
        ) : null}
      </span>
    );
  }

  function renderGridItem(item: MenuGridItem, animIndex: number) {
    const text = item.label ?? item.title ?? "";
    const inner = (
      <>
        {renderMenuIcon(item, "sm")}
        <span className="line-clamp-2 text-[11px] font-bold leading-tight text-[var(--text-primary)] sm:text-[11.5px]">
          {text}
        </span>
      </>
    );

    if (item.href) {
      return (
        <Link
          key={item.id}
          href={item.href}
          onClick={onClose}
          className={`${gridCellClass} no-underline`}
          style={{ ["--i" as string]: animIndex }}
        >
          {inner}
        </Link>
      );
    }

    return (
      <button
        key={item.id}
        type="button"
        onClick={item.action}
        className={gridCellClass}
        style={{ ["--i" as string]: animIndex }}
      >
        {inner}
      </button>
    );
  }

  return (
    <div data-presence={presence.state} className="fixed inset-0 z-[100] flex justify-end select-none m-fade">
      {/* 1. Backdrop Overlay */}
      <div
        className="fixed inset-0 bg-black/75 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* 2. Slideover Panel (Dark Purple & Black Theme) */}
      <div ref={panel} role="dialog" aria-modal="true" aria-label={locale === "en" ? "Menu" : "เมนู"}
        className="theme-drawer member-menu m-slide-in-right relative z-[101] flex h-full w-full max-w-[340px] flex-col gap-4 overflow-y-auto overscroll-contain p-4 sm:max-w-[380px] sm:p-5">
        {/* Top Header: Brand Logo & Close Button */}
        <div className="flex items-center justify-between">
          <CosmicLogoLink size="lg" onClick={onClose} />

          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดเมนู"
            className="menu-entry size-9 rounded-full text-[var(--text-primary)] flex items-center justify-center transition-all cursor-pointer border-0 active:scale-95"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Member Status Pill if Logged In */}
        {isLoggedIn && (
          <div className="menu-account flex items-center justify-between gap-2 rounded-[var(--radius-panel)] p-3">
            <HubNavLink href="/profile/account" onClick={onClose}
              className="flex min-w-0 cursor-pointer items-center gap-2.5 transition-opacity hover:opacity-85"
            >
              <div className="relative h-6 w-6 shrink-0">
                <Image
                  src={"/menu-icon/profile.webp"}
                  alt=""
                  fill
                  sizes="24px"
                  className="object-contain"
                />
              </div>
              <div className="flex min-w-0 flex-col gap-1 text-left">
                <span className="truncate text-sm font-bold leading-tight text-[var(--text-primary)]">
                  {profile.data?.displayName ?? ""}
                </span>
                <span className="tabular-nums text-xs text-[var(--text-secondary)]">
                  ฿{(wallet.data?.amount ?? 0).toFixed(2)}
                </span>
              </div>
            </HubNavLink>
            <button
              type="button"
              onClick={openLogoutConfirm}
              className="shrink-0 cursor-pointer rounded-lg bg-[var(--destructive)]/10 px-2.5 py-2 text-[11px] font-bold text-[var(--destructive)]"
            >
              ออกจากระบบ
            </button>
          </div>
        )}

        <div className="menu-list flex flex-col gap-2.5">
          {verticalListItems.map((item, idx) => (
            <MobileMenuVerticalRow key={item.id} item={item} animIndex={idx} onClose={onClose} />
          ))}
        </div>

        <div className="menu-grid rounded-[var(--radius-panel)] p-2">
          <div className="grid grid-cols-4 gap-2">
            {gridMenuItems.map((item, gIdx) => renderGridItem(item, gIdx + 6))}
          </div>
        </div>

        {/* ========================================================= */}
        {/* Section 3: ปุ่มกดด้านล่าง (2 คอลัมน์ grid-cols-2)             */}
        {/* ========================================================= */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              if (isLoggedIn) {
                onOpenDeposit?.();
              } else {
                onOpenRegister?.();
              }
            }}
            className="w-full h-12 rounded-full button-dark-purple flex items-center justify-center text-sm sm:text-[15px] font-extrabold cursor-pointer border-0 active:scale-98 transition-all px-2 whitespace-nowrap"
          >
            <span>{isLoggedIn ? "ฝากเงิน" : "สมัครสมาชิก"}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              if (isLoggedIn) {
                onOpenWithdraw?.();
              } else {
                onOpenLogin?.();
              }
            }}
            className="menu-entry w-full h-12 rounded-full text-[var(--text-primary)] flex items-center justify-center text-sm sm:text-[15px] font-extrabold cursor-pointer active:scale-98 transition-all px-2 whitespace-nowrap"
          >
            <span>{isLoggedIn ? "ถอนเงิน" : "เข้าสู่ระบบ"}</span>
          </button>
        </div>
        <ThemeMenuEntry onClose={onClose} />
      </div>
      <LogoutConfirmDialog />
    </div>
  );
}
