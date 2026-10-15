"use client";

import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "@/lib/i18n/navigation";
import { useRouter, useLocale } from "@/lib/i18n/navigation";
import { ChevronRight, Crown, LogOut, X } from "lucide-react";
import { usePresence } from "@/lib/usePresence";
import { useProfile } from "@/app/hooks/api/account";
import { useCashbackPanels } from "@/app/hooks/api/member";
import { useLogoutConfirm } from "@/app/hooks/useLogoutConfirm";
import { useLanguagePicker } from "@/app/components/i18n/LanguagePickerProvider";
import { LocaleFlag } from "@/app/components/i18n/LocaleFlag";
import { AVATAR_PRESETS, avatarPresetImageUrl } from "@/app/data/avatarPresets";
import { menuIconGold } from "@/lib/menuIconGold";

export interface DesktopMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onDeposit: () => void;
  onWithdraw: () => void;
  onOpenCoupon: () => void;
}

/** สีไล่ของธีม (ga→gb) — ธีมเริ่มต้นไม่มี --t-* จึง fallback เป็นสีปุ่มหลัก */
const G1 = "var(--t-ga, var(--primary-start))";
const G2 = "var(--t-gb, var(--primary-end))";
const GRADIENT = `linear-gradient(135deg, ${G1}, ${G2})`;
/** สีพื้น/การ์ด/ตัวอักษรของ drawer กำหนดใน surfaces.css (.drawer-aside) — ธีมสว่าง = ขาวไล่สีธีมจาง · ธีมมืด = ไล่เฉดเข้ม */
const INK = "text-[var(--dr-ink)]";
const CARD_BORDER = "1px solid var(--dr-card-border)";

const baht = (n: number | undefined) =>
  `฿ ${(n ?? 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/**
 * เมนู slide-over ฝั่งขวาของ desktop — เปิดจากปุ่ม hamburger ใน HeaderBar (แทน dropdown เดิม)
 * โครง: avatar · ฝาก/ถอน · โบนัสยอดเล่น/ยอดเสีย · รายการยาว 5 แถว · กริดไอคอน 3×3 · ออกจากระบบ (จัดกึ่งกลางจอ)
 * สี: พื้นนอก = สีไล่ของธีม (.theme-drawer ใน themes.css) · การ์ดข้างในใช้พื้น surface ของธีมเพื่อให้ตัวอักษรคอนทราสต์สูง
 */
export function DesktopMenuDrawer({
  isOpen,
  onClose,
  onDeposit,
  onWithdraw,
  onOpenCoupon,
}: DesktopMenuDrawerProps) {
  const router = useRouter();
  const locale = useLocale();
  const presence = usePresence(isOpen);
  const profile = useProfile();
  const cashback = useCashbackPanels();
  const { openLogoutConfirm, LogoutConfirmDialog } = useLogoutConfirm(onClose);
  const { openLanguagePicker } = useLanguagePicker();

  // Esc = ปิดเมนู
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!presence.render) return null;

  const avatarId = profile.data?.avatarPresetId || AVATAR_PRESETS[0].id;
  const go = (href: string) => {
    onClose();
    router.push(href);
  };

  const rowCls =
    "group flex w-full min-h-12 cursor-pointer items-center gap-3 rounded-md border-0 px-3 py-2 text-left text-[#ffffff] shadow-sm transition hover:brightness-110";

  const rows: { id: string; label: string; icon: string; onClick: () => void }[] = [
    { id: "vip", label: "ระดับสมาชิก VIP", icon: menuIconGold("rank.avif"), onClick: () => go("/vip") },
    { id: "commission", label: "รายได้คอมมิชชั่น", icon: menuIconGold("casino.avif"), onClick: () => go("/cashback") },
    { id: "referral", label: "แนะนำเพื่อน", icon: menuIconGold("refferal.avif"), onClick: () => go("/referral") },
    {
      id: "coupon",
      label: "คูปอง",
      icon: menuIconGold("coupon.avif"),
      onClick: () => {
        onClose();
        onOpenCoupon();
      },
    },
    { id: "bonus", label: "โบนัสพิเศษ", icon: menuIconGold("promotion.avif"), onClick: () => go("/promotions") },
  ];

  const grid: { id: string; label: string; icon?: string; onClick: () => void }[] = [
    { id: "promo", label: "โปรโมชั่น", icon: menuIconGold("promotion.avif"), onClick: () => go("/promotions") },
    { id: "event", label: "กิจกรรม", icon: "/menu-icon/event.avif", onClick: () => go("/event") },
    { id: "history", label: "ประวัติ", icon: menuIconGold("card.avif"), onClick: () => go("/transactions") },
    { id: "profile", label: "โปรไฟล์", icon: menuIconGold("rank.avif"), onClick: () => go("/profile/account") },
    { id: "cashback", label: "คืนยอด", icon: menuIconGold("casino.avif"), onClick: () => go("/cashback") },
    { id: "checkin", label: "เช็คอิน", icon: menuIconGold("checkin.avif"), onClick: () => go("/missions/check-in") },
    { id: "gems", label: "ร้านค้า Gems", icon: menuIconGold("diamond store.avif"), onClick: () => go("/gems-store") },
    { id: "wheel", label: "วงล้อ", icon: menuIconGold("wheels.avif"), onClick: () => go("/wheel") },
    {
      id: "lang",
      label: "ภาษา",
      onClick: () => {
        onClose();
        setTimeout(() => openLanguagePicker(), 0);
      },
    },
  ];

  // portal ไป body — HeaderBar เป็น stacking context (z-40) ทำให้ปุ่มลอยทับ drawer ถ้าอยู่ใน header
  return createPortal(
    <div data-presence={presence.state} className="fixed inset-0 z-[200] hidden select-none md:block m-fade">
      <aside
        className={`drawer-aside relative flex h-full w-full flex-col overflow-y-auto px-6 py-4 ${INK}`}
        aria-label="เมนูผู้ใช้"
      >
        {/* ส่วนหัว: avatar + ชื่อ */}
        <div className="relative mx-auto mt-auto flex w-full max-w-xl flex-col items-center pb-3">
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดเมนู"
            className="absolute right-0 top-0 grid h-9 w-9 cursor-pointer place-items-center rounded-full border-0 text-[#ffffff] shadow-sm transition hover:brightness-110"
            style={{ background: GRADIENT }}
          >
            <X className="h-5 w-5" />
          </button>
          <div className="relative h-16 w-16 overflow-hidden rounded-full border-[3px] bg-[#ffffff]" style={{ borderColor: G1 }}>
            <Image src={avatarPresetImageUrl(avatarId, 160)} alt="" fill sizes="64px" className="object-cover" />
          </div>
          <p className="mt-2 text-base font-extrabold text-[var(--dr-ink)]">{profile.data?.displayName ?? profile.data?.memberId}</p>
          <p className="inline-flex items-center gap-1 text-xs font-bold text-[var(--dr-muted)]">
            <Crown className="h-3.5 w-3.5" aria-hidden="true" />
            {profile.data?.memberId}
          </p>
        </div>

        <div className="mx-auto mb-auto flex w-full max-w-xl flex-col">
        {/* ฝาก / ถอน */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onDeposit();
            }}
            className="button-dark-purple flex h-12 cursor-pointer items-center justify-center text-[15px] font-extrabold"
          >
            ฝากเงิน
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onWithdraw();
            }}
            className="flex h-12 cursor-pointer items-center justify-center rounded-full border-2 bg-[var(--dr-card-bg)] text-[15px] font-extrabold text-[var(--dr-ink)] transition-colors hover:bg-[var(--dr-hover)]"
            style={{ borderColor: G1 }}
          >
            ถอนเงิน
          </button>
        </div>

        {/* โบนัสยอดเล่น / ยอดเสีย */}
        <div className="mt-2.5 grid grid-cols-2 gap-2.5">
          {[
            { label: "โบนัสยอดเล่น", value: cashback.data?.play.claimableThb, href: "/cashback" },
            { label: "โบนัสยอดเสีย", value: cashback.data?.loss.claimableThb, href: "/loss-rebate" },
          ].map((b) => (
            <Link
              key={b.label}
              href={b.href}
              onClick={onClose}
              className="flex items-center justify-between rounded-md bg-[var(--dr-card-bg)] px-3 py-2.5 text-[var(--dr-ink)] no-underline transition-colors hover:bg-[var(--dr-hover)]"
              style={{ border: CARD_BORDER }}
            >
              <span className="min-w-0">
                <span className="block text-xs font-semibold text-[var(--dr-muted)]">{b.label}</span>
                <span className="block text-base font-extrabold tabular-nums">{baht(b.value)}</span>
              </span>
              <ChevronRight className="h-4 w-4 shrink-0 text-[var(--dr-muted)]" aria-hidden="true" />
            </Link>
          ))}
        </div>

        {/* รายการยาว */}
        <div className="m-stagger mt-3 flex flex-col gap-2">
          {rows.map((r) => (
            <button key={r.id} type="button" onClick={r.onClick} className={rowCls} style={{ background: GRADIENT }}>
              <span className="relative h-8 w-8 shrink-0 rounded-md bg-[rgba(255,255,255,0.9)] p-0.5">
                <Image src={r.icon} alt="" fill sizes="32px" className="object-contain" />
              </span>
              <span className="min-w-0 flex-1 truncate text-[15px] font-extrabold drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]">{r.label}</span>
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[rgba(255,255,255,0.25)] text-[#ffffff]">
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>

        {/* กริดไอคอน 3×3 */}
        <div className="mt-3 grid grid-cols-3 gap-y-1 rounded-md bg-[var(--dr-card-bg)] p-2" style={{ border: CARD_BORDER }}>
          {grid.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={g.onClick}
              className="flex cursor-pointer flex-col items-center gap-1 rounded-md border-0 bg-transparent p-1.5 text-center text-[var(--dr-ink)] transition-colors hover:bg-[var(--dr-hover)]"
            >
              {g.icon ? (
                <span className="relative h-10 w-10">
                  <Image src={g.icon} alt="" fill sizes="40px" className="object-contain" />
                </span>
              ) : (
                <LocaleFlag locale={locale} className="h-10 w-10" />
              )}
              <span className="text-[13px] font-bold leading-tight">{g.label}</span>
            </button>
          ))}
        </div>

        {/* เปลี่ยนธีม + ออกจากระบบ */}
        <div className="mt-3 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              openLogoutConfirm();
            }}
            className="drawer-logout inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--dr-card-bg)] px-5 py-2 text-sm font-extrabold text-[var(--dr-danger)] transition-colors hover:bg-[var(--dr-hover)]"
            style={{ border: CARD_BORDER }}
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            ออกจากระบบ
          </button>
        </div>
        </div>
      </aside>
      <LogoutConfirmDialog />
    </div>,
    document.body,
  );
}
