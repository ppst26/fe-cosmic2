"use client";

import { Presence } from "@/components/Presence";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  Bell,
  Menu,
  Eye,
  EyeOff,
  RotateCw,
  LogOut,
  User as UserIcon,
  Clock,
  Gift,
  PlusCircle,
  ArrowUpRight,
  Settings2,
  ArrowLeftRight,
  Users,
  Ticket,
  Calendar,
  Crown,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useMenuUIOptional } from "@/context/MenuUIContext";
import { MobileMenuDialog } from "@/components/MobileMenuDialog";
import { useCouponUI } from "@/context/CouponUIContext";
import { useAuthUI } from "@/context/AuthUIContext";
import { useDeposit } from "@/context/DepositContext";

/* ========================================================================= */
/* Custom SVG Icons Matching the Exact Visual in User's Screenshot           */
/* ========================================================================= */

export function PodiumRankIcon({ className = "w-5 h-5 text-purple-400" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Sparkles around star */}
      <path d="M12 0.8v1.4M12 7.2v1.4M8.8 4.2h1.4M13.8 4.2h1.4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      {/* Star above #1 */}
      <path
        d="M12 2.5l.65 1.45 1.55.15-1.15 1.05.35 1.55-1.4-.8-1.4.8.35-1.55-1.15-1.05 1.55-.15.65-1.45z"
        fill="currentColor"
      />
      {/* Left block (step 2) */}
      <rect x="3.5" y="13" width="4.5" height="8" rx="0.5" fill="currentColor" />
      {/* Center block (step 1) */}
      <rect x="9.5" y="9.5" width="5" height="11.5" rx="0.5" fill="currentColor" />
      {/* Number 1 text inside center block */}
      <path d="M11.5 12.8l1-.6v4.8h-1" stroke="#000000" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
      {/* Right block (step 3) */}
      <rect x="16" y="15" width="4.5" height="6" rx="0.5" fill="currentColor" />
    </svg>
  );
}

export function PhonePromoIcon({ className = "w-5 h-5 text-purple-400" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      {/* Handset */}
      <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
      {/* Sound waves */}
      <path d="M14.5 4.5a6.5 6.5 0 016 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M14.5 8a3 3 0 012.8 2.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function MoneyBagIcon({ className = "w-5 h-5 text-purple-400" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Tied Pouch Bag */}
      <path
        d="M12 3.5c-1.8 0-2.8 1.2-2.8 2.2 0 .6.3 1.1.9 1.5C6.5 8.8 5 11.8 5 15.2c0 3.8 3.1 6.3 7 6.3s7-2.5 7-6.3c0-3.4-1.5-6.4-5.1-8C14.5 6.8 14.8 6.3 14.8 5.7c0-1-1-2.2-2.8-2.2z"
        fill="currentColor"
      />
      {/* Star circle / coin badge in center */}
      <circle cx="12" cy="15.2" r="3.2" fill="#000000" fillOpacity="0.45" />
      <path
        d="M12 13.5l.5 1.1 1.2.2-.9.8.2 1.2-1-.6-1 .6.2-1.2-.9-.8 1.2-.2.5-1.1z"
        fill="#f9c93c"
      />
    </svg>
  );
}

export function VipCrownIcon({ className = "w-5 h-5 text-purple-400" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M2.5 7l4 6 5.5-8 5.5 8 4-6v11.5a1.5 1.5 0 01-1.5 1.5h-16A1.5 1.5 0 012.5 18.5V7z" />
      <circle cx="2.5" cy="5.5" r="1.5" fill="currentColor" />
      <circle cx="12" cy="3.5" r="1.5" fill="currentColor" />
      <circle cx="21.5" cy="5.5" r="1.5" fill="currentColor" />
    </svg>
  );
}

/* ========================================================================= */
/* Header Quick Navigation Component (Thrill Borderless + Solid Surface)     */
/* ========================================================================= */

type QuickNavTab = "search" | "rank" | "promo" | "commission" | "shop" | null;

function resolveQuickNavTab(pathname: string | null): QuickNavTab {
  if (!pathname) return null;
  if (pathname.startsWith("/search")) return "search";
  if (pathname.startsWith("/rank")) return "rank";
  if (pathname.startsWith("/promotion")) return "promo";
  if (pathname.startsWith("/commission")) return "commission";
  if (pathname.startsWith("/shop") || pathname.startsWith("/diamond-shop")) return "shop";
  return null;
}

export function HeaderQuickNav({
  className = "",
  onSearchClick,
}: {
  className?: string;
  onSearchClick?: () => void;
}) {
  const router = useRouter();
  const pathname = usePathname();
  // active ตาม route ปัจจุบัน (หน้าแรกไม่มีแท็บ active)
  const activeTab = resolveQuickNavTab(pathname);

  return (
    <div
      className={`flex w-full items-center gap-1 sm:gap-1.5 rounded-2xl border-0 bg-[var(--surface-2)] p-1.5 shadow-[var(--shadow-card)] select-none ${className}`}
    >
      {/* 1. ค้นหาเกม */}
      <button
        type="button"
        onClick={() => {
          if (onSearchClick) {
            onSearchClick();
          } else {
            router.push("/search");
          }
        }}
        className={`group flex-1 min-w-0 flex flex-col items-center justify-center h-[52px] sm:h-[58px] px-1 sm:px-2 rounded-2xl transition-all cursor-pointer border-0 ${
          activeTab === "search"
            ? "quick-nav-item-active"
            : "bg-[var(--surface-1)] text-zinc-300 hover:text-white hover:bg-[var(--surface-3)]"
        }`}
      >
        <Search className="h-5 w-5 text-[var(--text-gold)] group-hover:scale-110 transition-transform shrink-0" strokeWidth={2.2} />
        <span className="mt-1 text-[10.5px] sm:text-[12px] font-bold text-white group-hover:text-[var(--text-gold)] whitespace-nowrap text-center leading-tight">
          ค้นหาเกม
        </span>
      </button>

      {/* เส้นแบ่งสีม่วงแนวตั้ง */}
      <div className="h-8 sm:h-9 w-[2px] bg-[var(--border-gold-soft)] mx-0.5 rounded-full shrink-0" />

      {/* 4 เมนูหลัก */}
      {/* 2. จัดอันดับ */}
      <Link
        href="/rank"
        className={`group flex-1 min-w-0 flex flex-col items-center justify-center h-[52px] sm:h-[58px] px-1 sm:px-2 rounded-2xl transition-all cursor-pointer border-0 no-underline ${
          activeTab === "rank"
            ? "quick-nav-item-active"
            : "bg-[var(--surface-1)] text-zinc-300 hover:text-white hover:bg-[var(--surface-3)]"
        }`}
      >
        <div className="relative h-6 w-6 sm:h-7 sm:w-7 shrink-0 transition-transform group-hover:scale-110">
          <Image src="/menu-icon/rank.avif" alt="จัดอันดับ" fill className="object-contain" />
        </div>
        <span className="mt-1 text-[10.5px] sm:text-[12px] font-bold text-white group-hover:text-[var(--text-gold)] whitespace-nowrap text-center leading-tight">
          จัดอันดับ
        </span>
      </Link>

      {/* 3. โปรโมชั่น */}
      <Link
        href="/promotions"
        className={`group flex-1 min-w-0 flex flex-col items-center justify-center h-[52px] sm:h-[58px] px-1 sm:px-2 rounded-2xl transition-all cursor-pointer border-0 no-underline ${
          activeTab === "promo"
            ? "quick-nav-item-active"
            : "bg-[var(--surface-1)] text-zinc-300 hover:text-white hover:bg-[var(--surface-3)]"
        }`}
      >
        <div className="relative h-6 w-6 sm:h-7 sm:w-7 shrink-0 transition-transform group-hover:scale-110">
          <Image src="/menu-icon/promotion.avif" alt="โปรโมชั่น" fill className="object-contain" />
        </div>
        <span className="mt-1 text-[10.5px] sm:text-[12px] font-bold text-white group-hover:text-[var(--text-gold)] whitespace-nowrap text-center leading-tight">
          โปรโมชั่น
        </span>
      </Link>

      {/* 4. คอมมิชชั่น */}
      <Link
        href="/commission"
        className={`group flex-1 min-w-0 flex flex-col items-center justify-center h-[52px] sm:h-[58px] px-1 sm:px-2 rounded-2xl transition-all cursor-pointer border-0 no-underline ${
          activeTab === "commission"
            ? "quick-nav-item-active"
            : "bg-[var(--surface-1)] text-zinc-300 hover:text-white hover:bg-[var(--surface-3)]"
        }`}
      >
        <div className="relative h-6 w-6 sm:h-7 sm:w-7 shrink-0 transition-transform group-hover:scale-110">
          <Image src="/menu-icon/referral.avif" alt="คอมมิชชั่น" fill className="object-contain" />
        </div>
        <span className="mt-1 text-[10.5px] sm:text-[12px] font-bold text-white group-hover:text-[var(--text-gold)] whitespace-nowrap text-center leading-tight">
          คอมมิชชั่น
        </span>
      </Link>

      {/* 5. ร้านค้าเพชร */}
      <Link
        href="/shop"
        className={`group flex-1 min-w-0 flex flex-col items-center justify-center h-[52px] sm:h-[58px] px-1 sm:px-2 rounded-2xl transition-all cursor-pointer border-0 no-underline ${
          activeTab === "shop"
            ? "quick-nav-item-active"
            : "bg-[var(--surface-1)] text-zinc-300 hover:text-white hover:bg-[var(--surface-3)]"
        }`}
      >
        <div className="relative h-6 w-6 sm:h-7 sm:w-7 shrink-0 transition-transform group-hover:scale-110">
          <Image src="/menu-icon/diamond.avif" alt="ร้านค้าเพชร" fill className="object-contain" />
        </div>
        <span className="mt-1 text-[10.5px] sm:text-[12px] font-bold text-white group-hover:text-[var(--text-gold)] whitespace-nowrap text-center leading-tight">
          ร้านค้าเพชร
        </span>
      </Link>
    </div>
  );
}

/* ========================================================================= */
/* Thai Flag Component                                                       */
/* ========================================================================= */

export function ThaiFlag() {
  return (
    <div
      aria-label="ภาษาไทย"
      className="h-8 w-8 overflow-hidden rounded-full ring-1 ring-white/10 shrink-0 select-none"
    >
      <div className="h-[20%] bg-[#f9c93c]" />
      <div className="h-[18%] bg-white" />
      <div className="h-[24%] bg-[#1d3f98]" />
      <div className="h-[18%] bg-white" />
      <div className="h-[20%] bg-[#f9c93c]" />
    </div>
  );
}

/* ========================================================================= */
/* Main Header Component                                                     */
/* ========================================================================= */

export interface HeaderProps {
  onOpenLogin?: () => void;
  onOpenRegister?: () => void;
  onOpenTheme?: () => void;
  onOpenDeposit?: () => void;
  onOpenWithdraw?: () => void;
  activeCat?: string;
  onSelectCat?: (id: string) => void;
}

export function Header({
  onOpenLogin,
  onOpenRegister,
  onOpenTheme,
  onOpenDeposit,
  onOpenWithdraw,
  activeCat = "home",
  onSelectCat,
}: HeaderProps) {
  const {
    user,
    isLoggedIn,
    logout,
    isBalanceHidden,
    toggleHideBalance,
    refreshBalance,
    isRefreshingBalance,
  } = useAuth();

  const menuUI = useMenuUIOptional();
  const [searchValue, setSearchValue] = useState("");
  const [isMobileMenuOpenLocal, setIsMobileMenuOpenLocal] = useState(false);
  const isMobileMenuOpen = menuUI?.isMobileMenuOpen ?? isMobileMenuOpenLocal;
  const openMobileMenu = () => (menuUI ? menuUI.openMobileMenu() : setIsMobileMenuOpenLocal(true));
  const closeMobileMenu = () => (menuUI ? menuUI.closeMobileMenu() : setIsMobileMenuOpenLocal(false));
  const toggleMobileMenu = () =>
    menuUI ? menuUI.toggleMobileMenu() : setIsMobileMenuOpenLocal((v) => !v);
  const [isDesktopUserMenuOpen, setIsDesktopUserMenuOpen] = useState(false);
  const { openCoupon } = useCouponUI();
  const authUI = useAuthUI();
  const deposit = useDeposit();

  const openLoginFn = onOpenLogin ?? authUI.openLogin;
  const openRegisterFn = onOpenRegister ?? authUI.openRegister;
  const openDepositFn = onOpenDeposit ?? deposit.openDeposit;
  const openWithdrawFn = onOpenWithdraw ?? deposit.openWithdraw;

  const mobileChromeRef = useRef<HTMLDivElement>(null);
  const [mobileChromeHeight, setMobileChromeHeight] = useState(0);

  useEffect(() => {
    const node = mobileChromeRef.current;
    if (!node || typeof window === "undefined") return;

    const measure = () => setMobileChromeHeight(node.getBoundingClientRect().height);

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(node);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [isLoggedIn]);

  const handleDeposit = () => {
    if (!isLoggedIn) {
      openLoginFn();
    } else if (openDepositFn) {
      openDepositFn();
    } else {
      alert("เปิดหน้าระบบฝากเงินออโต้");
    }
  };

  const handleWithdraw = () => {
    if (!isLoggedIn) {
      openLoginFn();
    } else if (openWithdrawFn) {
      openWithdrawFn();
    } else {
      alert("เปิดหน้าระบบถอนเงินออโต้");
    }
  };

  return (
    <header className="relative z-40 w-full shrink-0 select-none">
      {/* ========================================================= */}
      {/* 1. MOBILE HEADER (md:hidden) */}
      {/* ========================================================= */}
      <div className="md:hidden">
        {/* fixed: โลโก้ + ยอด + เติมเงิน/ถอน (sticky บน body+overflow-x:clip มักไม่ทำงาน) */}
        <div
          ref={mobileChromeRef}
          className="fixed inset-x-0 top-0 z-40 bg-[#0b0b0b] shadow-[0_4px_24px_rgba(0,0,0,0.35)]"
          style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
        >
        {!isLoggedIn ? (
          /* GUEST: ก่อนเข้าสู่ระบบ (Thrill Style: Borderless + Solid Dark + Black-Purple) */
          <div className="border-b border-white/[0.04] bg-[#0b0b0b] px-3.5 py-3 flex items-center justify-between shadow-md">
            {/* Logo */}
            <Link
              href="/"
              className="shrink-0 cursor-pointer"
              onClick={() => onSelectCat?.("home")}
            >
              <Image
                src="/assets/logo.png"
                alt="XGAMBET"
                width={56}
                height={42}
                className="h-9 w-auto object-contain"
                priority
              />
            </Link>

            {/* Buttons: เข้าสู่ระบบ / สมัครสมาชิก / เมนู Slideover (Black-Purple Solid Style) */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={openLoginFn}
                className="button-dark-purple h-9 sm:h-10 px-3.5 sm:px-4 text-[13px] sm:text-[14px] cursor-pointer flex items-center justify-center"
              >
                เข้าสู่ระบบ
              </button>
              <button
                type="button"
                onClick={openRegisterFn}
                className="btn-gold-outline h-9 sm:h-10 px-3 sm:px-3.5 text-[13px] sm:text-[14px] active:scale-95 transition-all cursor-pointer flex items-center justify-center"
              >
                สมัครสมาชิก
              </button>
              <button
                type="button"
                aria-label="เมนู"
                onClick={openMobileMenu}
                className="grid h-9 w-9 place-items-center cursor-pointer active:scale-95 transition-transform"
              >
                <Menu className="h-6 w-6 text-white" strokeWidth={2.5} />
              </button>
            </div>
          </div>
        ) : (
          /* MEMBER: หลังเข้าสู่ระบบ (Black-Purple Solid Style) */
          <div className="border-b border-white/[0.04] bg-[#0b0b0b] px-3.5 pt-3 pb-3">
            {/* ด้านบน: โลโก้, เครดิตคงเหลือ, กระดิ่ง, เมนู */}
            <div className="flex items-center justify-between gap-2">
              {/* โลโก้ */}
              <Link
                href="/"
                className="shrink-0 cursor-pointer"
                onClick={() => onSelectCat?.("home")}
              >
                <Image
                  src="/assets/logo.png"
                  alt="XGAMBET"
                  width={56}
                  height={42}
                  className="h-9 w-auto object-contain"
                  priority
                />
              </Link>

              {/* ขวา: เครดิตคงเหลือ, กระดิ่ง, เมนู */}
              <div className="flex items-center gap-2 sm:gap-2.5">
                {/* กล่องเพชรคงเหลือ & เครดิตคงเหลือ Capsule */}
                <div className="flex items-center gap-2.5 rounded-full border-0 bg-[#161616] px-3 sm:px-3.5 py-1">
                  <div className="flex flex-col text-[11px] leading-tight min-w-[70px] sm:min-w-[82px]">
                    {/* แถวเพชร (เพชรคงเหลือ) */}
                    <Link
                      href="/shop"
                      title="เปิดหน้าร้านค้าเพชร"
                      className="flex items-center justify-between gap-2 pb-0.5 border-b border-purple-500/30 no-underline cursor-pointer hover:opacity-80"
                    >
                      <div className="flex items-center gap-1 font-bold text-purple-300">
                        <span>เพชร</span>
                        <span className="text-[10px]">💎</span>
                      </div>
                      <span className="font-extrabold font-mono text-purple-300 text-[12px]">
                        {isBalanceHidden
                          ? "••••"
                          : (user?.diamonds ?? 28450).toLocaleString("en-US")}
                      </span>
                    </Link>

                    {/* แถวเครดิต (เครดิตคงเหลือ: 1,580.00) */}
                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <span className="font-bold text-white/80">เครดิต</span>
                      <span className="font-extrabold font-mono text-white text-[12px]">
                        {(user?.points ?? 1580).toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </span>
                    </div>
                  </div>

                  {/* ปุ่มโยกเงิน / รีเฟรชทรงกลมสีม่วง */}
                  <button
                    type="button"
                    onClick={refreshBalance}
                    title="โยกเงิน / อัปเดตยอดเงิน"
                    className="w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center text-[#26262a] shrink-0 cursor-pointer hover:bg-purple-700 active:scale-95 transition-all border-0"
                  >
                    <ArrowLeftRight
                      className={`w-3.5 h-3.5 text-[#26262a] stroke-[2.5] ${
                        isRefreshingBalance ? "animate-spin" : ""
                      }`}
                    />
                  </button>
                </div>

                {/* กระดิ่งแจ้งเตือนวงกลมสีม่วง */}
                <button
                  type="button"
                  aria-label="แจ้งเตือน"
                  onClick={() => alert(`คุณมีการแจ้งเตือน ${user?.unreadNotiCount || 0} รายการ`)}
                  className="relative grid h-9 w-9 place-items-center rounded-full border-0 bg-[#161616] text-purple-300 cursor-pointer active:scale-95 transition-transform hover:bg-[#1e1e1e]"
                >
                  <Bell className="h-4 w-4 fill-purple-400 text-purple-400" />
                  {user && user.unreadNotiCount > 0 && (
                    <span className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-red-600 text-[9px] font-bold text-white flex items-center justify-center">
                      {user.unreadNotiCount}
                    </span>
                  )}
                </button>

                {/* เมนู 3 ขีดสีขาว */}
                <button
                  type="button"
                  aria-label="เมนู"
                  onClick={toggleMobileMenu}
                  className="grid h-9 w-9 place-items-center cursor-pointer active:scale-95 transition-transform"
                >
                  <Menu className="h-6 w-6 text-white" strokeWidth={2.5} />
                </button>
              </div>
            </div>

            {/* ด้านล่าง: ปุ่ม เติมเงิน, ปุ่ม ถอน (Black-Purple Solid Style) */}
            <div className="grid grid-cols-2 gap-3 pt-3">
              {/* ปุ่ม เติมเงิน */}
              <button
                type="button"
                onClick={handleDeposit}
                className="button-dark-purple h-11 text-[15px] cursor-pointer flex items-center justify-center gap-1.5"
              >
                เติมเงิน
              </button>

              {/* ปุ่ม ถอน */}
              <button
                type="button"
                onClick={handleWithdraw}
                    className="h-11 btn-gold-outline text-[15px] active:scale-95 transition-all cursor-pointer flex items-center justify-center"
              >
                ถอน
              </button>
            </div>
          </div>
        )}
        </div>

        <div
          className={`md:hidden w-full shrink-0 ${mobileChromeHeight === 0 ? (isLoggedIn ? "min-h-[7.75rem]" : "min-h-[3.25rem]") : ""}`}
          style={mobileChromeHeight > 0 ? { height: mobileChromeHeight } : undefined}
          aria-hidden
        />

        {/* Mobile Quick Navigation Bar — เลื่อนตามหน้า (ไม่อยู่ในแถบ fixed) */}
        <div className="w-full px-2 pb-2 pt-1">
          <HeaderQuickNav />
        </div>

        {/* Slideover Mobile Menu Dialog (ตรงตามรูปภาพต้นแบบ) */}
        <MobileMenuDialog
          isOpen={isMobileMenuOpen}
          onClose={closeMobileMenu}
          onOpenLogin={openLoginFn}
          onOpenRegister={openRegisterFn}
          onOpenDeposit={handleDeposit}
          onOpenWithdraw={handleWithdraw}
          onOpenCoupon={openCoupon}
        />
      </div>

      {/* ========================================================= */}
      {/* 2. DESKTOP HEADER (hidden md:block) */}
      {/* ========================================================= */}
      <div className="hidden md:block bg-[#0b0b0b]">
        {/* Top row */}
        <div className="relative h-[82px] border-b border-white/[0.04] bg-[#0b0b0b]">
          <div className="mx-auto flex h-full max-w-[1980px] items-center px-10">
            {/* Search */}
            <label className="flex h-12 w-64 items-center rounded-full border-0 bg-[#161616] px-5 text-zinc-400 focus-within:ring-2 focus-within:ring-purple-500/50 transition-all">
              <input
                type="text"
                placeholder="ค้นหาเกมที่นี่"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="w-full bg-transparent text-[15px] font-semibold outline-none placeholder:text-zinc-500 text-white"
              />
              <Search className="h-5 w-5 shrink-0 text-purple-400" strokeWidth={2.2} />
            </label>

            {/* Center logo */}
            <Link
              href="/"
              onClick={() => onSelectCat?.("home")}
              className="cursor-pointer absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hover:scale-105 transition-transform"
            >
              <Image
                src="/assets/desktop-logo.png"
                alt="XGAMBET"
                width={66}
                height={58}
                className="h-[58px] w-[66px] object-contain"
                priority
              />
            </Link>

            {/* Account controls */}
            <div className="ml-auto flex items-center gap-2.5">
              {!isLoggedIn ? (
                /* GUEST: Before Login (Black-Purple Theme) */
                <>
                  <button
                    onClick={openLoginFn}
                    className="button-dark-purple h-11 px-6 text-[16px] cursor-pointer flex items-center justify-center"
                  >
                    เข้าสู่ระบบ
                  </button>
                  <button
                    onClick={openRegisterFn}
                    className="h-11 btn-gold-outline px-6 text-[16px] cursor-pointer active:scale-95 transition-all flex items-center justify-center"
                  >
                    สมัครสมาชิก
                  </button>
                </>
              ) : (
                /* MEMBER: Logged In State (Black-Purple Theme) */
                <>
                  {/* Diamonds & Credits Display Pill */}
                  <div className="flex items-center h-11 px-4 rounded-full bg-[#161616] border-0 gap-3.5">
                    {/* เพชรคงเหลือ */}
                    <Link
                      href="/shop"
                      title="เปิดหน้าร้านค้าเพชร"
                      className="flex flex-col text-left no-underline cursor-pointer hover:opacity-80"
                    >
                      <span className="text-[10px] text-zinc-400 leading-none">เพชร คงเหลือ</span>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="text-xs">💎</span>
                        <span className="text-[15px] font-black font-mono text-purple-300">
                          {isBalanceHidden
                            ? "••••••••"
                            : (user?.diamonds ?? 28450).toLocaleString("en-US")}
                        </span>
                      </div>
                    </Link>

                    {/* เส้นแบ่งแนวตั้ง */}
                    <div className="h-6 w-[1px] bg-purple-500/30" />

                    {/* เครดิตคงเหลือ: 1,580.00 */}
                    <div className="flex flex-col text-left">
                      <span className="text-[10px] text-zinc-400 leading-none">เครดิตคงเหลือ</span>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="text-[15px] font-black font-mono text-white">
                          {(user?.points ?? 1580).toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 border-l border-white/10 pl-2">
                      <button
                        onClick={toggleHideBalance}
                        title={isBalanceHidden ? "แสดงยอด" : "ซ่อนยอด"}
                        className="text-zinc-400 hover:text-white text-xs cursor-pointer p-0.5"
                      >
                        {isBalanceHidden ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>

                      <button
                        onClick={refreshBalance}
                        title="รีเฟรชยอด"
                        className={`text-zinc-400 hover:text-purple-300 text-xs cursor-pointer p-0.5 transition-transform ${
                          isRefreshingBalance ? "animate-spin text-purple-300" : ""
                        }`}
                      >
                        <RotateCw className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* เติมเงิน / Deposit */}
                  <button
                    onClick={handleDeposit}
                    className="button-dark-purple h-11 px-4 text-[16px] cursor-pointer flex items-center gap-1.5"
                  >
                    <PlusCircle className="w-5 h-5 text-white" />
                    <span>เติมเงิน</span>
                  </button>

                  {/* ถอน / Withdraw */}
                  <button
                    onClick={handleWithdraw}
                    className="btn-gold-outline h-11 px-4 text-[16px] cursor-pointer active:scale-95 transition-all flex items-center gap-1.5"
                  >
                    <ArrowUpRight className="w-5 h-5 text-[var(--text-gold)]" />
                    <span>ถอน</span>
                  </button>

                  {/* Notification Bell */}
                  <button
                    onClick={() => alert(`คุณมีการแจ้งเตือนใหม่ ${user?.unreadNotiCount} รายการ`)}
                    className="relative grid h-11 w-11 place-items-center rounded-xl border-0 bg-[#161616] text-purple-400 cursor-pointer hover:bg-[#1e1e1e] transition-colors"
                  >
                    <Bell className="h-5 w-5" />
                    {user && user.unreadNotiCount > 0 && (
                      <span className="absolute top-1.5 right-1.5 h-4 w-4 rounded-full bg-red-600 text-[10px] font-black text-white flex items-center justify-center">
                        {user.unreadNotiCount}
                      </span>
                    )}
                  </button>

                  {/* User Profile Avatar Dropdown */}
                  <div className="relative">
                    <button
                      onClick={() => setIsDesktopUserMenuOpen(!isDesktopUserMenuOpen)}
                      className="flex items-center gap-2 h-12 px-3 rounded-2xl border-0 bg-[#161616] hover:bg-[#1e1e1e] cursor-pointer transition-all"
                    >
                      <div className="w-7 h-7 rounded-full bg-[#f9c93c] flex items-center justify-center text-xs text-[#26262a]">
                        {user?.avatar || "👑"}
                      </div>
                      <div className="flex flex-col text-left">
                        <span className="text-xs font-bold text-white max-w-[90px] truncate">
                          {user?.username}
                        </span>
                        <span className="text-[10px] text-purple-300 font-semibold leading-none">
                          {user?.vipTier}
                        </span>
                      </div>
                    </button>

                    <Presence show={isDesktopUserMenuOpen}>
                      <div className="absolute right-0 mt-2 w-60 rounded-2xl bg-[#161616] border-0 shadow-[0_10px_30px_rgba(0,0,0,0.6)] p-2 z-50 m-dropdown text-xs">
                        <div className="p-2.5 border-b border-white/10 mb-1">
                          <p className="font-bold text-white text-sm">{user?.displayName}</p>
                          <p className="text-[11px] text-zinc-400 font-mono mt-0.5">{user?.phone}</p>
                          <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/10 text-[11px]">
                            <span className="text-zinc-400">เพชรคงเหลือ:</span>
                            <span className="font-bold text-purple-300">💎 {(user?.diamonds ?? 28450).toLocaleString("en-US")}</span>
                          </div>
                          <div className="flex items-center justify-between mt-1 text-[11px]">
                            <span className="text-zinc-400">เครดิตคงเหลือ:</span>
                            <span className="font-bold text-white">{(user?.points ?? 1580).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                          </div>
                        </div>

                        <div className="space-y-0.5">
                          <Link
                            href="/profile"
                            onClick={() => setIsDesktopUserMenuOpen(false)}
                            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/5 text-left cursor-pointer no-underline"
                          >
                            <UserIcon className="w-4 h-4 text-purple-400" />
                            <span>ข้อมูลส่วนตัว</span>
                          </Link>
                          <Link
                            href="/referral"
                            onClick={() => setIsDesktopUserMenuOpen(false)}
                            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/5 text-left cursor-pointer no-underline"
                          >
                            <Users className="w-4 h-4 text-purple-400" />
                            <span>แนะนำเพื่อน (สร้างรายได้)</span>
                          </Link>
                          <button
                            onClick={() => {
                              setIsDesktopUserMenuOpen(false);
                              openCoupon();
                            }}
                            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/5 text-left cursor-pointer"
                          >
                            <Ticket className="w-4 h-4 text-purple-400" />
                            <span>กรอกรหัสคูปอง</span>
                          </button>
                          <Link
                            href="/check-in"
                            onClick={() => setIsDesktopUserMenuOpen(false)}
                            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/5 text-left cursor-pointer no-underline"
                          >
                            <Calendar className="w-4 h-4 text-purple-400" />
                            <span>เช็คอินรายวัน (รับเพชรฟรี)</span>
                          </Link>
                          <Link
                            href="/rank"
                            onClick={() => setIsDesktopUserMenuOpen(false)}
                            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/5 text-left cursor-pointer no-underline"
                          >
                            <Crown className="w-4 h-4 text-amber-400" />
                            <span>ระดับสมาชิก VIP & สิทธิประโยชน์</span>
                          </Link>
                          <button
                            onClick={() => {
                              setIsDesktopUserMenuOpen(false);
                              alert("เปิดหน้าประวัติการเงิน");
                            }}
                            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/5 text-left cursor-pointer"
                          >
                            <Clock className="w-4 h-4 text-purple-400" />
                            <span>ประวัติการเงิน</span>
                          </button>
                          <button
                            onClick={() => {
                              setIsDesktopUserMenuOpen(false);
                              alert("เปิดหน้ารับโบนัสและแต้มสะสม");
                            }}
                            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/5 text-left cursor-pointer"
                          >
                            <Gift className="w-4 h-4 text-pink-400" />
                            <span>ภารกิจ & ของรางวัล</span>
                          </button>
                          <button
                            onClick={() => {
                              setIsDesktopUserMenuOpen(false);
                              onOpenTheme?.();
                            }}
                            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/5 text-left cursor-pointer"
                          >
                            <Settings2 className="w-4 h-4 text-purple-400" />
                            <span>เปลี่ยนธีมหน้าเว็บ</span>
                          </button>
                        </div>

                        <div className="pt-1 mt-1 border-t border-white/10">
                          <button
                            onClick={async () => {
                              setIsDesktopUserMenuOpen(false);
                              await logout();
                            }}
                            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-red-400 hover:bg-red-500/10 font-bold cursor-pointer text-left"
                          >
                            <LogOut className="w-4 h-4" />
                            <span>ออกจากระบบ</span>
                          </button>
                        </div>
                      </div>
                    </Presence>
                  </div>
                </>
              )}

              {/* Language Flag */}
              <div className="ml-1 cursor-pointer hover:opacity-90 transition-opacity">
                <ThaiFlag />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

// Export both Header and HeaderBar for backwards compatibility
export const HeaderBar = Header;
