"use client";

import { useVipPlayer } from "@/app/hooks/api/member";
import { vipProgress } from "@/lib/domain/vipProgress";
import { lobbyCategoryForPath } from "@/lib/gamingCategories";
import { useCosmicDesign } from "@/lib/theme";
import { LayoutGrid as GridIcon } from "lucide-react";
import { useMemberWallet } from "@/app/hooks/api/memberWallet";


import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CosmicLogoLink } from "@/components/brand/CosmicLogo";
import { HubNavLink } from "@/app/components/hub/HubNavLink";
import Link from "@/lib/i18n/navigation";
import { usePathname } from "@/lib/i18n/navigation";
import {
  User,
  Menu,
  PlusCircle,
  ArrowLeft,
  ArrowUpRight,
  Crown,
  Gift,
  Wallet,
  Gem,
} from "lucide-react";
import { useAuth } from "@/app/components/auth/AuthProvider";
import { useNotificationFeed } from "@/app/hooks/api/account";
import { useMenuUIOptional } from "@/context/MenuUIContext";
import { MobileMenuDialog } from "@/components/MobileMenuDialog";
import { useCouponUI } from "@/context/CouponUIContext";
import { useAuthUI } from "@/context/AuthUIContext";
import { useDeposit } from "@/context/DepositContext";
import { useNotifications } from "@/app/components/notifications/NotificationProvider";
import { NotificationBellButton } from "@/app/components/notifications/NotificationBellButton";
import { DesktopMenuDrawer } from "@/components/layout/DesktopMenuDrawer";
import { AnimatedMenuIcon } from "@/components/layout/AnimatedMenuIcon";
import { useDesktopHubModal } from "@/app/components/hub/DesktopHubModalProvider";
import { FeatureSearch } from "@/components/search/FeatureSearch";
import { History, UserRound } from "lucide-react";
import { NotificationDesktopPopover } from "@/app/components/notifications/NotificationDesktopPopover";
import { useLanguagePicker } from "@/app/components/i18n/LanguagePickerProvider";
import { LocaleFlag } from "@/app/components/i18n/LocaleFlag";
import { useLogoutConfirm } from "@/app/hooks/useLogoutConfirm";
import { useLocale } from "@/lib/i18n/navigation";
import { LOCALE_LABELS } from "@/lib/i18n/config";

/* ========================================================================= */
/* Custom SVG Icons Matching the Exact Visual in User's Screenshot           */
/* ========================================================================= */

export function PodiumRankIcon({ className = "w-5 h-5 text-icon-accent" }: { className?: string }) {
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

export function PhonePromoIcon({ className = "w-5 h-5 text-icon-accent" }: { className?: string }) {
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

export function MoneyBagIcon({ className = "w-5 h-5 text-icon-accent" }: { className?: string }) {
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

export function VipCrownIcon({ className = "w-5 h-5 text-icon-accent" }: { className?: string }) {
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

type QuickNavTab = "profile" | "rank" | "promo" | "commission" | "shop" | null;

function resolveQuickNavTab(pathname: string | null): QuickNavTab {
  if (!pathname) return null;
  if (pathname.startsWith("/profile")) return "profile";
  if (pathname.startsWith("/vip")) return "rank";
  if (pathname.startsWith("/promotion")) return "promo";
  if (pathname.startsWith("/cashback")) return "commission";
  if (pathname.startsWith("/gems-store") || pathname.startsWith("/diamond-shop")) return "shop";
  return null;
}

export function HeaderQuickNav({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  // active ตาม route ปัจจุบัน (หน้าแรกไม่มีแท็บ active)
  const activeTab = resolveQuickNavTab(pathname);

  return (
    <div
      className={`theme-brand-surface mobile-chrome-surface mobile-chrome-surface--quick flex w-full items-center gap-1 sm:gap-1.5 rounded-xl border border-white/[0.06] p-1.5 shadow-[var(--shadow-card)] select-none ${className}`}
    >
      {/* 1. โปรไฟล์ */}
      <HubNavLink
        href="/profile/account"
        className={`group flex-1 min-w-0 flex flex-col items-center justify-center h-[58px] sm:h-[58px] px-0.5 sm:px-2 rounded-xl transition-all cursor-pointer border-0 no-underline ${
          activeTab === "profile"
            ? "quick-nav-item-active"
            : "bg-[var(--surface-1)] text-zinc-300 hover:text-white hover:bg-[var(--surface-3)]"
        }`}
      >
        <User aria-hidden="true" className="h-[22px] w-[22px] sm:h-6 sm:w-6 shrink-0 text-[var(--text-gold)] transition-transform group-hover:scale-110" strokeWidth={2.2} />
        <span className="mt-1 text-[clamp(10px,2.9vw,11.5px)] sm:text-[12px] font-bold text-white group-hover:text-[var(--text-gold)] whitespace-nowrap text-center leading-tight">
          โปรไฟล์
        </span>
      </HubNavLink>

      {/* เส้นแบ่งสีม่วงแนวตั้ง */}
      <div className="h-7 sm:h-9 w-px bg-[var(--border-gold-soft)] mx-0.5 rounded-full shrink-0" />

      {/* 4 เมนูหลัก */}
      {/* 2. ระดับ (VIP) */}
      <HubNavLink
        href="/vip"
        className={`group flex-1 min-w-0 flex flex-col items-center justify-center h-[58px] sm:h-[58px] px-0.5 sm:px-2 rounded-xl transition-all cursor-pointer border-0 no-underline ${
          activeTab === "rank"
            ? "quick-nav-item-active"
            : "bg-[var(--surface-1)] text-zinc-300 hover:text-white hover:bg-[var(--surface-3)]"
        }`}
      >
        <Crown aria-hidden="true" className="h-[22px] w-[22px] sm:h-6 sm:w-6 shrink-0 text-[var(--text-gold)] transition-transform group-hover:scale-110" strokeWidth={2.2} />
        <span className="mt-1 text-[clamp(10px,2.9vw,11.5px)] sm:text-[12px] font-bold text-white group-hover:text-[var(--text-gold)] whitespace-nowrap text-center leading-tight">
          ระดับ
        </span>
      </HubNavLink>

      {/* 3. โปรโมชั่น */}
      <HubNavLink
        href="/promotions"
        className={`group flex-1 min-w-0 flex flex-col items-center justify-center h-[58px] sm:h-[58px] px-0.5 sm:px-2 rounded-xl transition-all cursor-pointer border-0 no-underline ${
          activeTab === "promo"
            ? "quick-nav-item-active"
            : "bg-[var(--surface-1)] text-zinc-300 hover:text-white hover:bg-[var(--surface-3)]"
        }`}
      >
        <Gift aria-hidden="true" className="h-[22px] w-[22px] sm:h-6 sm:w-6 shrink-0 text-[var(--text-gold)] transition-transform group-hover:scale-110" strokeWidth={2.2} />
        <span className="mt-1 text-[clamp(10px,2.9vw,11.5px)] sm:text-[12px] font-bold text-white group-hover:text-[var(--text-gold)] whitespace-nowrap text-center leading-tight">
          โปรโมชั่น
        </span>
      </HubNavLink>

      {/* 4. คอมมิชชั่น */}
      <HubNavLink
        href="/cashback"
        className={`group flex-1 min-w-0 flex flex-col items-center justify-center h-[58px] sm:h-[58px] px-0.5 sm:px-2 rounded-xl transition-all cursor-pointer border-0 no-underline ${
          activeTab === "commission"
            ? "quick-nav-item-active"
            : "bg-[var(--surface-1)] text-zinc-300 hover:text-white hover:bg-[var(--surface-3)]"
        }`}
      >
        <Wallet aria-hidden="true" className="h-[22px] w-[22px] sm:h-6 sm:w-6 shrink-0 text-[var(--text-gold)] transition-transform group-hover:scale-110" strokeWidth={2.2} />
        <span className="mt-1 text-[clamp(10px,2.9vw,11.5px)] sm:text-[12px] font-bold text-white group-hover:text-[var(--text-gold)] whitespace-nowrap text-center leading-tight">
          คอมมิชชั่น
        </span>
      </HubNavLink>

      {/* 5. ร้านค้าเพชร */}
      <HubNavLink
        href="/gems-store"
        className={`group flex-1 min-w-0 flex flex-col items-center justify-center h-[58px] sm:h-[58px] px-0.5 sm:px-2 rounded-xl transition-all cursor-pointer border-0 no-underline ${
          activeTab === "shop"
            ? "quick-nav-item-active"
            : "bg-[var(--surface-1)] text-zinc-300 hover:text-white hover:bg-[var(--surface-3)]"
        }`}
      >
        <Gem aria-hidden="true" className="h-[22px] w-[22px] sm:h-6 sm:w-6 shrink-0 text-[var(--text-gold)] transition-transform group-hover:scale-110" strokeWidth={2.2} />
        <span className="mt-1 text-[clamp(10px,2.9vw,11.5px)] sm:text-[12px] font-bold text-white group-hover:text-[var(--text-gold)] whitespace-nowrap text-center leading-tight">
          ร้านค้าเพชร
        </span>
      </HubNavLink>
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
  onOpenDeposit?: () => void;
  onOpenWithdraw?: () => void;
  activeCat?: string;
  onSelectCat?: (id: string) => void;
}

export function Header({
  onOpenLogin,
  onOpenRegister,
  onOpenDeposit,
  onOpenWithdraw,
  activeCat = "home",
  onSelectCat,
}: HeaderProps) {
  const { isAuthenticated: isLoggedIn } = useAuth();
  const { LogoutConfirmDialog } = useLogoutConfirm();
  const { openNotifications } = useNotifications();
  const { openLanguagePicker } = useLanguagePicker();
  const locale = useLocale();
  const wallet = useMemberWallet();
  const { data: vipPlayer } = useVipPlayer();
  const balanceAmount = (wallet.data?.amount ?? 0);
  /** glass ไม่มี source จำนวนแจ้งเตือนที่ยังไม่อ่าน — 0 = ซ่อน badge */
  const unreadNotiCount = useNotificationFeed().data?.unreadCount ?? 0;

  const pathname = usePathname();
  const isHomeRoute = pathname === "/";
  const { openHub } = useDesktopHubModal();
  const menuUI = useMenuUIOptional();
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

  // ให้ element sticky อื่น (เช่น sidebar หน้าแรก) เว้นระยะใต้ header ที่ fixed
  useEffect(() => {
    if (mobileChromeHeight <= 0) return;
    document.documentElement.style.setProperty("--mobile-chrome-height", `${mobileChromeHeight}px`);
  }, [mobileChromeHeight]);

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

  const cosmicDesign = useCosmicDesign();
  const en = locale === "en";
  const lobby = isHomeRoute || !!lobbyCategoryForPath(pathname);
  const parent = pathname.startsWith("/promotions/") ? "/promotions" : pathname.startsWith("/reward/") ? "/reward" : "/";
  if (cosmicDesign) return <>
    <div className="cm2 cm2-top">
      <header><div className="wrap flex items-center gap-3">
        {!lobby && <Link href={parent} aria-label={en ? "Back" : "ย้อนกลับ"} className="cm2-back md:hidden"><ArrowLeft size={18}/></Link>}
        <div className="cm2-brand-row flex shrink-0 items-center">
        <Link href="/" className="brand">cosmic<b>bet</b><sup>✦</sup></Link>
        <button className="round hidden lg:block" aria-label={en ? "Menu" : "เมนู"} onClick={() => setIsDesktopUserMenuOpen(true)}><GridIcon/></button>
        </div>
        <div className="cm2-header-actions ml-auto flex min-w-0 items-center gap-2">
          <button className="round hidden md:block" onClick={openLanguagePicker}>{locale.toUpperCase()}</button>
          {isLoggedIn ? <>
            <button className="round hidden md:block" onClick={() => openHub("account")} aria-label="Profile"><UserRound/></button>
            <div className="md:hidden"><NotificationBellButton size="sm" unreadCount={unreadNotiCount} onClick={openNotifications}/></div>
            <div className="hidden md:block"><NotificationDesktopPopover unreadCount={unreadNotiCount}/></div>
            <button type="button" className="cm2-rank" onClick={() => openHub("vip")}>
              {vipPlayer ? "VIP " + vipProgress(vipPlayer).level : "VIP"}
            </button>
            <button type="button" className="cm2-credit" onClick={() => wallet.refresh()}
              aria-label={(en ? "Refresh balance " : "รีเฟรชยอดเครดิต ") + balanceAmount.toFixed(2)}>
              {balanceAmount.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}
            </button>
          </> : <>
            <button className="tile action" onClick={openLoginFn}>{en ? "Login" : "เข้าสู่ระบบ"}</button>
            <button className="lime action" onClick={openRegisterFn}>{en ? "Register" : "สมัคร"}</button>
          </>}
        </div>
      </div></header>
    </div>
    <MobileMenuDialog isOpen={lobby && isMobileMenuOpen} onClose={closeMobileMenu} onOpenLogin={openLoginFn}
      onOpenRegister={openRegisterFn} onOpenDeposit={handleDeposit} onOpenWithdraw={handleWithdraw} onOpenCoupon={openCoupon}/>
    <DesktopMenuDrawer isOpen={isDesktopUserMenuOpen} onClose={() => setIsDesktopUserMenuOpen(false)}
      onDeposit={handleDeposit} onWithdraw={handleWithdraw} onOpenCoupon={openCoupon}/>
    <LogoutConfirmDialog/>
  </>;
  return (
    <header className="relative z-40 w-full shrink-0 select-none md:sticky md:top-0">
      {/* ========================================================= */}
      {/* 1. MOBILE HEADER (md:hidden) */}
      {/* ========================================================= */}
      <div className="md:hidden">
        {/* fixed: โลโก้ + ยอด (ฝาก/ถอนอยู่ที่ BottomNav) */}
        <div
          ref={mobileChromeRef}
          className="theme-brand-surface mobile-chrome-surface mobile-chrome-surface--top fixed inset-x-0 top-[var(--pwa-banner-h,0px)] z-40"
          style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
        >
        {/* โลโก้อยู่ที่เดียวทั้งสองสถานะ — guest ↔ member ไม่ remount รูป (กัน LCP/กระพริบตอน session resolve) */}
        <div className={"border-0 bg-transparent px-4 py-2.5"}>
          <div className={`flex items-center justify-between${isLoggedIn ? " gap-2" : ""}`}>
            <CosmicLogoLink
              size="header"
              priority
              onClick={() => onSelectCat?.("home")}
              className={isLoggedIn ? "[&_img]:!h-7" : undefined}
            />

            {isLoggedIn ? (
              <div className="flex items-center gap-1.5 sm:gap-2.5">
                {/* กล่องเครดิตคงเหลือ Capsule */}
                <div className="flex items-center gap-1.5 rounded-full border-0 bg-[var(--bg-surface)] px-3.5 py-1.5">
                  <div className="flex flex-col text-[11px] leading-tight min-w-[84px]">
                    {/* แถวเครดิต (เครดิตคงเหลือ: 1,580.00) */}
                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <Wallet className="h-4 w-4 shrink-0 text-white/80" strokeWidth={2.2} aria-label="เครดิต" role="img" />
                      <span className="cosmic-value cosmic-value--emphasis font-semibold font-mono text-[14px]">
                        {balanceAmount.toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </span>
                    </div>
                  </div>

                </div>

                {/* กระดิ่งแจ้งเตือน */}
                <NotificationBellButton size="sm" unreadCount={unreadNotiCount} onClick={openNotifications} />

                {/* เมนู 3 ขีดสีขาว */}
                <button
                  type="button"
                  aria-label="เมนู"
                  onClick={toggleMobileMenu}
                  className="grid h-10 w-10 place-items-center cursor-pointer active:scale-95 transition-transform"
                >
                  <Menu className="h-6 w-6 text-white" strokeWidth={2.5} />
                </button>
              </div>
            ) : (
            <div className="header-guest-actions flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={openLoginFn}
                className="header-auth-btn button-dark-purple cursor-pointer"
              >
                {!isHomeRoute && locale === "en" ? "Log in" : "เข้าสู่ระบบ"}
              </button>
              <button
                type="button"
                onClick={openRegisterFn}
                className="header-auth-btn btn-gold-outline cursor-pointer transition-all active:scale-95"
              >
                {!isHomeRoute && locale === "en" ? "Register" : "สมัครสมาชิก"}
              </button>
              <button
                type="button"
                aria-label="เมนู"
                onClick={openMobileMenu}
                className="grid h-10 w-10 place-items-center cursor-pointer active:scale-95 transition-transform"
              >
                <Menu className="h-6 w-6 text-white" strokeWidth={2.5} />
              </button>
            </div>
            )}
          </div>
        </div>
        </div>

        <div
          className={`md:hidden w-full shrink-0 ${mobileChromeHeight === 0 ? (isLoggedIn ? "min-h-[2.75rem]" : "min-h-[2.5rem]") : ""}`}
          style={mobileChromeHeight > 0 ? { height: mobileChromeHeight } : undefined}
          aria-hidden
        />

        {/* Mobile Quick Navigation Bar — เลื่อนตามหน้า (ไม่อยู่ในแถบ fixed) */}
        <div className="w-full px-3 pb-2 pt-3">
          <HeaderQuickNav />
        </div>

        {/* Slideover Mobile Menu Dialog (ตรงตามรูปภาพต้นแบบ) */}
        <MobileMenuDialog
          isOpen={isHomeRoute && isMobileMenuOpen}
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
      <div className="theme-brand-surface hidden md:block mobile-chrome-surface mobile-chrome-surface--top">
        {/* Top row */}
        <div className="relative h-[82px] border-0 bg-transparent">
          <div className="mx-auto flex h-full max-w-[var(--lobby-content-max)] items-center px-6">
            {/* โลโก้ชิดซ้าย (แทนที่ช่องค้นหาเดิม) */}
            <CosmicLogoLink
              size="hero"
              priority
              onClick={() => onSelectCat?.("home")}
              className="transition-transform hover:scale-105"
            />

            {/* กระดิ่งแจ้งเตือน + ปุ่มเปลี่ยนภาษา — ชิดขวาของโลโก้ */}
            <div className="ml-4 flex items-center gap-2.5">
              {isLoggedIn && isHomeRoute && <NotificationDesktopPopover unreadCount={unreadNotiCount} />}
              <button
                type="button"
                onClick={openLanguagePicker}
                aria-label={LOCALE_LABELS[locale].native}
                aria-haspopup="dialog"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 hover:opacity-90 transition-opacity"
              >
                <LocaleFlag locale={locale} className="h-7 w-7" />
              </button>
            </div>

            {!isHomeRoute && <FeatureSearch />}
            {/* Account controls */}
            <div className="ml-auto flex items-center gap-2.5">
              {!isLoggedIn ? (
                /* GUEST: Before Login (Black-Purple Theme) */
                <>
                  <button
                    type="button"
                    onClick={openLoginFn}
                    className="header-auth-btn button-dark-purple cursor-pointer"
                  >
                    {!isHomeRoute && locale === "en" ? "Log in" : "เข้าสู่ระบบ"}
                  </button>
                  <button
                    type="button"
                    onClick={openRegisterFn}
                    className="header-auth-btn btn-gold-outline cursor-pointer transition-all active:scale-95"
                  >
                    {!isHomeRoute && locale === "en" ? "Register" : "สมัครสมาชิก"}
                  </button>
                </>
              ) : (
                /* MEMBER: Logged In State (Black-Purple Theme) */
                <>
                  {/* Credits Display Pill */}
                  <div className="flex h-11 items-center rounded-full border-0 bg-[var(--bg-surface)] px-4">
                    <div className="flex flex-col text-left">
                      <span className="text-[10px] leading-none text-zinc-400">เครดิตคงเหลือ</span>
                      <span className="cosmic-value cosmic-value--emphasis mt-0.5 font-mono text-[15px] font-black">
                        {balanceAmount.toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </span>
                    </div>
                  </div>

                  {/* เติมเงิน / Deposit */}
                  <button
                    onClick={handleDeposit}
                    style={{ width: "9rem", minWidth: "9rem", height: "2.75rem", minHeight: "2.75rem", boxSizing: "border-box" }}
                    className="button-dark-purple px-4 text-[16px] cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <PlusCircle className="w-5 h-5 text-white" />
                    <span>{locale === "en" ? "Deposit" : "ฝากเงิน"}</span>
                  </button>

                  {/* ถอน / Withdraw */}
                  <button
                    onClick={handleWithdraw}
                    style={{ width: "9rem", minWidth: "9rem", height: "2.75rem", minHeight: "2.75rem", boxSizing: "border-box" }}
                    className="btn-gold-outline header-withdraw-btn px-4 text-[16px] cursor-pointer active:scale-95 transition-all flex items-center justify-center gap-1.5"
                  >
                    <ArrowUpRight className="w-5 h-5 text-[var(--text-gold)] header-withdraw-btn__icon" />
                    <span>{!isHomeRoute && locale === "en" ? "Withdraw" : "ถอน"}</span>
                  </button>
              {!isHomeRoute && <NotificationDesktopPopover unreadCount={unreadNotiCount} />}
              {isLoggedIn && !isHomeRoute && <>
                <button aria-label={locale === "en" ? "Transaction history" : "ประวัติธุรกรรม"} className="p-2" onClick={() => openHub("transactions")}><History size={22}/></button>
                <button aria-label={locale === "en" ? "Profile" : "โปรไฟล์"} className="p-2" onClick={() => openHub("account")}><UserRound size={22}/></button>
              </>}


                  {/* User Profile Avatar Dropdown */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setIsDesktopUserMenuOpen(!isDesktopUserMenuOpen)}
                      aria-label="เมนูผู้ใช้"
                      aria-expanded={isDesktopUserMenuOpen}
                      className="group grid h-12 w-12 cursor-pointer place-items-center rounded-2xl border-0 bg-transparent transition-all hover:bg-white/10 active:scale-95"
                    >
                      <AnimatedMenuIcon open={isDesktopUserMenuOpen} />
                    </button>
                  </div>
                </>
              )}

            </div>
          </div>
        </div>
      </div>
      <DesktopMenuDrawer
        isOpen={isDesktopUserMenuOpen}
        onClose={() => setIsDesktopUserMenuOpen(false)}
        onDeposit={handleDeposit}
        onWithdraw={handleWithdraw}
        onOpenCoupon={openCoupon}
      />
      <LogoutConfirmDialog />
    </header>
  );
}

// Export both Header and HeaderBar for backwards compatibility
export const HeaderBar = Header;
