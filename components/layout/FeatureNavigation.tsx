"use client";

import { ArrowDownToLine, ArrowUpFromLine, Gem, LayoutGrid, Users } from "lucide-react";
import { MobileMenuDialog } from "@/components/MobileMenuDialog";
import Link, { useLocale } from "@/lib/i18n/navigation";
import { useAuth } from "@/app/components/auth/AuthProvider";
import { useOverlayLayer } from "@/app/hooks/useOverlayLayer";
import { useMenuUI } from "@/context/MenuUIContext";
import { useDeposit } from "@/context/DepositContext";
import { useCouponUI } from "@/context/CouponUIContext";
import { useAuthUI } from "@/context/AuthUIContext";

const tile = "flex min-w-0 flex-col items-center justify-center gap-2 rounded-[var(--radius-control)] p-2 text-center text-xs hover:bg-[var(--surface-hover)]";

export function FeatureNavigation() {
  const en = useLocale() === "en";
  const { isAuthenticated } = useAuth();
  const { openLogin, openRegister } = useAuthUI();
  const { openDeposit, openWithdraw } = useDeposit();
  const { openCoupon } = useCouponUI();
  const { isMobileMenuOpen, closeMobileMenu } = useMenuUI();
  const menuLayer = useOverlayLayer("menu");
  const open = menuLayer.isOpen || isMobileMenuOpen;
  const close = () => {
    if (isMobileMenuOpen) closeMobileMenu();
    if (menuLayer.isOpen) menuLayer.close();
  };
  const menu = en ? "Menu" : "เมนู";
  return <>
    <nav aria-label={en ? "Main menu" : "เมนูหลัก"} className="mobile-chrome-surface mobile-chrome-surface--bottom fixed inset-x-0 bottom-0 z-[80] grid grid-cols-5 bg-[var(--bg-nav)] pb-[env(safe-area-inset-bottom)] text-[var(--text-primary)] lg:hidden">
      <Link href="/referral" className={tile}><Users size={22}/>{en ? "Referrals" : "แนะนำเพื่อน"}</Link>
      <button onClick={isAuthenticated ? openDeposit : openLogin} className={tile}><ArrowDownToLine size={22}/>{en ? "Deposit" : "ฝากเงิน"}</button>
      <button onClick={() => menuLayer.open()} className={tile} aria-expanded={open}><LayoutGrid size={22}/>{menu}</button>
      <button onClick={isAuthenticated ? openWithdraw : openLogin} className={tile}><ArrowUpFromLine size={22}/>{en ? "Withdraw" : "ถอนเงิน"}</button>
      <Link href="/gems-store" className={tile}><Gem size={22}/>{en ? "Gems" : "ร้านเพชร"}</Link>
    </nav>
    <MobileMenuDialog
      isOpen={open}
      onClose={close}
      onOpenLogin={openLogin}
      onOpenRegister={openRegister}
      onOpenDeposit={openDeposit}
      onOpenWithdraw={openWithdraw}
      onOpenCoupon={openCoupon}
    />
  </>;
}
