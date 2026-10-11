"use client";

import { usePresence } from "@/lib/usePresence";
import React, { useState } from "react";
import Image from "next/image";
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
  Megaphone,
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

/** ไอคอน 3D โทนทอง — public/assets/3d/menu-icon-gold */
const MENU_ICON_GOLD = "/assets/3d/menu-icon-gold";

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
  tag?: string;
  href?: string;
  action?: () => void;
};

const MOBILE_MENU_VERTICAL_ROW_CLASS =
  "m-pop m-press group flex w-full min-h-11 items-center gap-2.5 rounded-lg border border-white/[0.06] bg-[var(--surface-2)] px-2.5 py-2 text-left transition-colors hover:border-[color-mix(in_srgb,var(--accent-primary)_35%,transparent)] hover:bg-[var(--surface-3)] cursor-pointer";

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
        <div className="relative h-8 w-8 shrink-0 transition-transform duration-200 group-hover:scale-110 sm:h-9 sm:w-9">
          <Image src={item.icon} alt="" fill sizes="40px" className="object-contain" />
        </div>
      )
    : (
        <span className="text-[var(--purple-300)] transition-transform duration-200 group-hover:scale-110">
          {item.Icon ? <item.Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" /> : null}
        </span>
      );

  const inner = (
    <>
      {iconBox}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="truncate text-xs font-bold leading-snug text-zinc-100 transition-colors group-hover:text-white">
          {title}
        </span>
        {item.tag ? (
          <span
            className="inline-flex w-fit max-w-full items-center rounded-md px-1.5 py-px text-[9px] font-extrabold leading-tight text-[var(--cta-gold-fg)]"
            style={{
              background:
                "linear-gradient(180deg, var(--accent-primary) 0%, color-mix(in srgb, var(--accent-primary) 82%, #000) 100%)",
            }}
          >
            {item.tag}
          </span>
        ) : null}
      </div>
      <span
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.06] bg-[var(--surface-1)] text-zinc-500 transition-colors group-hover:border-[color-mix(in_srgb,var(--accent-primary)_40%,transparent)] group-hover:text-[var(--accent-primary)]"
        aria-hidden="true"
      >
        <ChevronRight className="h-4 w-4" strokeWidth={2.5} />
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
  const { isAuthenticated: isLoggedIn } = useAuth();
  const { openLogoutConfirm, LogoutConfirmDialog } = useLogoutConfirm(onClose);
  const { openNotifications } = useNotifications();
  const { openLanguagePicker } = useLanguagePicker();
  const locale = useLocale();
  const profile = useProfile();
  const wallet = useWallet();

  const presence = usePresence(isOpen);
  if (!presence.render) return null;

  // 1. เมนูแนวยาว (Card 1: 5 รายการ)
  const verticalListItems = [
    {
      id: "vip",
      title: "ระดับสมาชิก VIP",
      icon: `${MENU_ICON_GOLD}/rank.avif`,
      Icon: Crown,
      tag: "VIP",
      href: "/vip",
      action: () => {
        onClose();
        router.push("/vip");
      },
    },
    {
      id: "commission",
      title: "รายได้คอมมิชชั่น",
      icon: `${MENU_ICON_GOLD}/commision.avif`,
      Icon: Coins,
      tag: "0.8%",
      href: "/cashback",
      action: () => {
        onClose();
        router.push("/cashback");
      },
    },
    {
      id: "referral",
      title: "แนะนำเพื่อน",
      icon: `${MENU_ICON_GOLD}/referral.avif`,
      Icon: Users,
      tag: "รับ 10%",
      href: "/referral",
      action: () => {
        onClose();
        router.push("/referral");
      },
    },
    {
      id: "coupon",
      title: "คูปอง",
      icon: `${MENU_ICON_GOLD}/coupon.avif`,
      Icon: Ticket,
      tag: "โค้ดฟรี",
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
      icon: `${MENU_ICON_GOLD}/diamond%20shop.avif`,
      Icon: Gem,
      tag: "HOT",
      href: "/gems-store",
      action: () => {
        onClose();
        router.push("/gems-store");
      },
    },
  ];

  // 2. เมนูแบบกริด 3x3 (Card 2: 9 รายการ)
  const gridMenuItems = [
    {
      id: "promo",
      label: "โปรโมชั่น",
      icon: `${MENU_ICON_GOLD}/promotion.avif`,
      Icon: Gift,
      href: "/promotions",
      action: () => {
        onClose();
        router.push("/promotions");
      },
    },
    {
      id: "news",
      label: "ข่าวสาร",
      icon: "/assets/3d/menuicon/news.avif",
      Icon: Megaphone,
      action: () => alert("เปิดหน้าข่าวสารและประกาศจากระบบ"),
    },
    {
      id: "activities",
      label: "กิจกรรม",
      icon: "/menu-icon/event.avif",
      Icon: Package,
      href: "/event",
      action: () => {
        onClose();
        router.push("/event");
      },
    },
    {
      id: "history",
      label: "ประวัติ",
      icon: `${MENU_ICON_GOLD}/history.avif`,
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
      icon: `${MENU_ICON_GOLD}/notification.avif`,
      action: () => {
        onClose();
        openNotifications();
      },
    },
    {
      id: "checkin",
      label: "เช็คอิน",
      icon: `${MENU_ICON_GOLD}/checkin.avif`,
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
      icon: "/assets/3d/menuicon/doc.avif",
      action: () => alert("เปิดคู่มือการใช้งานและคำถามที่พบบ่อย (FAQ)"),
    },
    {
      id: "wheel",
      label: "วงล้อ",
      Icon: FerrisWheel,
      icon: `${MENU_ICON_GOLD}/wheel.avif`,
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
    "m-pop m-press flex flex-col items-center justify-center gap-1.5 p-2 rounded-xl hover:bg-[#18212c] transition-colors cursor-pointer group border-0 text-center";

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
        className="text-[var(--purple-300)] transition-transform duration-200 group-hover:scale-110"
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
        <span className="line-clamp-2 text-[11px] font-bold leading-tight text-zinc-300 transition-colors group-hover:text-purple-300 sm:text-[11.5px]">
          {text}
        </span>
        {item.tag ? (
          <span className="badge-pill-accent rounded-md px-1.5 py-0.5 text-[9px] font-extrabold leading-none">
            {item.tag}
          </span>
        ) : null}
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
        className="fixed inset-0 bg-black/75 backdrop-blur-[3px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* 2. Slideover Panel (Dark Purple & Black Theme) */}
      <div className="m-slide-in-right bg-[var(--bg-app)] bg-[image:var(--surface-ambient)] relative z-[101] flex h-full w-full max-w-[340px] flex-col overflow-y-auto border-0 border-l border-white/[0.04] p-4 text-white shadow-[-12px_0_35px_rgba(0,0,0,0.85)] sm:max-w-[380px] sm:p-5">
        {/* Top Header: Brand Logo & Close Button */}
        <div className="flex items-center justify-between pb-3.5 mb-2 border-b border-white/[0.04]">
          <CosmicLogoLink size="lg" onClick={onClose} />

          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดเมนู"
            className="w-8 h-8 rounded-full bg-[#121a24] hover:bg-[#18212c] text-zinc-300 hover:text-white flex items-center justify-center transition-all cursor-pointer border-0 active:scale-95"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Member Status Pill if Logged In */}
        {isLoggedIn && (
          <div className="mb-3 flex items-center justify-between rounded-xl border-0 bg-[#121a24] p-2.5">
            <div
              onClick={() => {
                onClose();
                router.push("/profile/account");
              }}
              className="flex cursor-pointer items-center gap-2.5 transition-opacity hover:opacity-85"
            >
              <div className="relative h-8 w-8 shrink-0">
                <Image
                  src={`${MENU_ICON_GOLD}/profile.avif`}
                  alt=""
                  fill
                  sizes="32px"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-xs font-bold leading-tight text-white">
                  {profile.data?.displayName ?? ""}
                </span>
                <span className="font-mono text-[10px] text-zinc-400">
                  ฿{(wallet.data?.amount ?? 0).toFixed(2)}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={openLogoutConfirm}
              className="cursor-pointer rounded-lg border-0 bg-rose-500/10 px-2.5 py-1 text-[11px] font-bold text-rose-400 hover:text-rose-300"
            >
              ออกจากระบบ
            </button>
          </div>
        )}

        <div className="mb-3.5 flex flex-col gap-1.5">
          {verticalListItems.map((item, idx) => (
            <MobileMenuVerticalRow key={item.id} item={item} animIndex={idx} onClose={onClose} />
          ))}
        </div>

        <div className="mb-4 rounded-3xl border-0 bg-[var(--surface-2)] p-3 sm:p-3.5">
          <div className="grid grid-cols-3 gap-x-1.5 gap-y-3.5">
            {gridMenuItems.map((item, gIdx) => renderGridItem(item, gIdx + 6))}
          </div>
        </div>

        {/* ========================================================= */}
        {/* Section 3: ปุ่มกดด้านล่าง (2 คอลัมน์ grid-cols-2)             */}
        {/* ========================================================= */}
        <div className="mt-auto pt-2 grid grid-cols-2 gap-2 sm:gap-2.5">
          {/* ปุ่ม 1: เติมเงินด่วน / สมัครสมาชิก (Primary Button สไตล์ Electric Vivid Purple) */}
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
            className="w-full h-12 rounded-full button-dark-purple flex items-center justify-center text-sm sm:text-[15px] font-extrabold cursor-pointer border-0 active:scale-98 transition-all px-2 whitespace-nowrap shadow-[0_4px_16px_rgba(249,201,60,0.3)]"
          >
            <span>{isLoggedIn ? "เติมเงินด่วน" : "สมัครสมาชิก"}</span>
          </button>

          {/* ปุ่ม 2: ถอนเงิน / เข้าสู่ระบบ (Secondary Button โทนสีมืดขอบนีออน) */}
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
            className="w-full h-12 rounded-full bg-[#121a24] hover:bg-[#18212c] text-purple-200 hover:text-white border border-purple-500/25 flex items-center justify-center text-sm sm:text-[15px] font-extrabold cursor-pointer active:scale-98 transition-all px-2 whitespace-nowrap shadow-[0_4px_16px_rgba(0,0,0,0.3)]"
          >
            <span>{isLoggedIn ? "ถอนเงิน" : "เข้าสู่ระบบ"}</span>
          </button>
        </div>
      </div>
      <LogoutConfirmDialog />
    </div>
  );
}
