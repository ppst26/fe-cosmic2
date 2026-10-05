"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BellOff,
  Bell,
  ChevronRight,
  Sparkles,
  Gift,
  CheckCircle2,
  X,
  Share2,
  Clock,
  ShieldCheck,
  Coins,
  ArrowRight,
} from "lucide-react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { HeaderBar, Footer, FloatingControls } from "@/components/layout";
import { LoginModal } from "@/components/LoginModal";
import { WalletModal } from "@/components/WalletModal";
import { ThemeCustomizerModal } from "@/components/ThemeCustomizerModal";
import { PROMOTIONS, PromotionItem } from "@/data/promotions";
import { useToast } from "@/context/ToastContext";

export default function PromotionsPage() {
  const { showToast } = useToast();

  // Tabs: "all" (โปรโมชั่น) vs "special" (โปรโมชั่นพิเศษ)
  const [activeTab, setActiveTab] = useState<"all" | "special">("all");

  // Opt-in Status: "disabled" (ปิดรับโปรโมชั่น) vs "enabled" (เปิดรับโปรโมชั่น)
  const [promoOptIn, setPromoOptIn] = useState<boolean>(false);

  // Selected promo for detail modal
  const [selectedPromo, setSelectedPromo] = useState<PromotionItem | null>(null);
  const [claimSuccess, setClaimSuccess] = useState<boolean>(false);

  // Global modals
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);
  const [walletModal, setWalletModal] = useState<{
    isOpen: boolean;
    tab?: "deposit-withdraw" | "promo" | "history";
    subTab?: "deposit" | "withdraw";
  }>({ isOpen: false, tab: "deposit-withdraw", subTab: "deposit" });

  const filteredPromos =
    activeTab === "all"
      ? PROMOTIONS.filter((p) => p.category === "general")
      : PROMOTIONS.filter((p) => p.category === "special");

  const handleToggleOptIn = () => {
    const nextState = !promoOptIn;
    setPromoOptIn(nextState);
    const msg = nextState
      ? "เปิดรับโปรโมชั่นแล้ว! ท่านจะได้รับสิทธิพิเศษทุกยอดฝาก"
      : "ปิดรับโปรโมชั่นแล้ว (ยอดฝากจะไม่ติดเงื่อนไขเทิร์นโอเวอร์)";
    showToast(msg, nextState ? "success" : "info");
  };

  const handleClaimPromo = (promo: PromotionItem) => {
    setClaimSuccess(true);
    setTimeout(() => {
      setClaimSuccess(false);
      setSelectedPromo(null);
      // Open wallet deposit modal with promo tab
      setWalletModal({ isOpen: true, tab: "deposit-withdraw", subTab: "deposit" });
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-white">
      {/* 1. Global Header Bar */}
      <HeaderBar
        onOpenLogin={() => setIsLoginOpen(true)}
        onOpenRegister={() => setIsRegisterOpen(true)}
        onOpenTheme={() => setIsThemeModalOpen(true)}
        onOpenDeposit={() =>
          setWalletModal({ isOpen: true, tab: "deposit-withdraw", subTab: "deposit" })
        }
        onOpenWithdraw={() =>
          setWalletModal({ isOpen: true, tab: "deposit-withdraw", subTab: "withdraw" })
        }
      />

      {/* 2. Main Promotions Container (Mobile First & Centered Desktop) */}
      <main className="flex-1 w-full max-w-[760px] mx-auto px-3.5 sm:px-5 py-3 sm:py-5 space-y-3.5 sm:space-y-4">
        {/* ========================================================= */}
        {/* A. Breadcrumb Bar (หน้าหลัก / โปรโมชั่น + ปุ่มแชร์)         */}
        {/* ========================================================= */}
        <Breadcrumb
          items={[
            { label: "หน้าหลัก", href: "/" },
            { label: "โปรโมชั่น" },
          ]}
          shareTitle="โปรโมชั่นสุดคุ้ม XGAMBET CTMX Legend Pro"
        />

        {/* ========================================================= */}
        {/* B. Hero Promotion Banner (ตรงตามรูปภาพต้นแบบ)               */}
        {/* ========================================================= */}
        <div className="relative w-full rounded-[22px] sm:rounded-[26px] overflow-hidden border border-white/[0.06] bg-[#121212] shadow-[0_8px_30px_rgba(0,0,0,0.6)]">
          {/* Banner Graphic */}
          <div className="relative w-full aspect-[21/9] sm:aspect-[2.4/1] overflow-hidden">
            <Image
              src="/assets/promo-hero-banner.jpg"
              alt="XGAMBET ORIGIN PROMOTIONS"
              fill
              priority
              className="object-cover object-center transform hover:scale-102 transition-transform duration-500"
            />
            {/* Ambient Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-transparent opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-r from-purple-950/40 via-transparent to-purple-950/30 pointer-events-none" />

            {/* Inner Content Text on Banner */}
            <div className="absolute bottom-2.5 left-3.5 right-3.5 sm:bottom-4 sm:left-5 sm:right-5 flex items-end justify-between">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-black bg-[#f9c93c] text-[#26262a] shadow-sm">
                  ORIGIN SPECIAL
                </span>
                <p className="text-xs sm:text-sm text-zinc-200 font-bold mt-1 drop-shadow-md">
                  สุดยอดโปรโมชั่นเว็บตรง ติดตลาด ตัว Top ของไทย
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* C. Segmented Tabs: [โปรโมชั่น]  [โปรโมชั่นพิเศษ]           */}
        {/* ========================================================= */}
        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[#161616] border border-white/[0.04]">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={`py-2.5 sm:py-3 px-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer border-0 active:scale-98 ${
              activeTab === "all"
                ? "button-dark-purple text-white shadow-none"
                : "bg-transparent text-zinc-400 hover:text-white"
            }`}
          >
            โปรโมชั่น
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("special")}
            className={`py-2.5 sm:py-3 px-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer border-0 active:scale-98 ${
              activeTab === "special"
                ? "button-dark-purple text-white shadow-none"
                : "bg-transparent text-zinc-400 hover:text-white"
            }`}
          >
            โปรโมชั่นพิเศษ
          </button>
        </div>

        {/* ========================================================= */}
        {/* D. Status Opt-In Bar (ปิดรับโปรโมชั่น / เปลี่ยน)          */}
        {/* ========================================================= */}
        <div className="rounded-[18px] sm:rounded-[20px] bg-[#161616] p-3 sm:p-3.5 flex items-center justify-between border border-white/[0.04]">
          <div className="flex items-center gap-2.5">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center ${
                promoOptIn
                  ? "bg-purple-500/20 text-purple-300"
                  : "bg-zinc-800/80 text-zinc-400"
              }`}
            >
              {promoOptIn ? (
                <Bell className="w-4 h-4 text-purple-300" />
              ) : (
                <BellOff className="w-4 h-4 text-zinc-400" />
              )}
            </div>

            <span className="text-xs sm:text-[13px] font-extrabold text-white">
              {promoOptIn ? "เปิดรับโปรโมชั่น (รับโบนัส)" : "ปิดรับโปรโมชั่น"}
            </span>
          </div>

          <button
            type="button"
            onClick={handleToggleOptIn}
            className="text-xs sm:text-[13px] font-extrabold text-purple-300 hover:text-purple-200 px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer border-0 active:scale-95"
          >
            เปลี่ยน
          </button>
        </div>

        {/* ========================================================= */}
        {/* E. Promotions List Cards (ตรงตามรูปภาพอ้างอิง)             */}
        {/* ========================================================= */}
        <div className="space-y-3 pt-1">
          {filteredPromos.map((promo) => (
            <div
              key={promo.id}
              onClick={() => setSelectedPromo(promo)}
              className="group relative rounded-[20px] sm:rounded-[22px] bg-[#161616] hover:bg-[#1b1b1b] p-3 sm:p-3.5 flex items-center gap-3.5 border border-white/[0.04] hover:border-purple-500/30 transition-all cursor-pointer shadow-sm active:scale-99"
            >
              {/* Left Promo Artwork Thumbnail */}
              <div
                className={`relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden shrink-0 bg-gradient-to-br ${promo.badgeColor} p-2 flex flex-col justify-between shadow-md`}
              >
                {/* Background Pattern */}
                <div className="absolute inset-0 bg-black/25 backdrop-blur-[1px]" />

                {/* Top LOGO badge */}
                <div className="relative z-10">
                  <span className="inline-block text-[9px] font-black px-1.5 py-0.5 rounded bg-black/60 text-white tracking-widest">
                    LOGO
                  </span>
                </div>

                {/* Center / Bottom Promo Callout */}
                <div className="relative z-10 text-center">
                  <span className="text-2xl sm:text-3xl block drop-shadow-md">
                    {promo.emoji}
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-black text-white bg-black/50 px-2 py-0.5 rounded-full mt-1 inline-block truncate max-w-full">
                    {promo.tag}
                  </span>
                </div>
              </div>

              {/* Middle Title & Description */}
              <div className="flex-1 min-w-0 pr-1">
                <h3 className="text-sm sm:text-base font-extrabold text-white group-hover:text-purple-300 transition-colors truncate">
                  {promo.title}
                </h3>

                <p className="text-xs sm:text-[13px] text-zinc-400 font-medium line-clamp-2 mt-1 leading-relaxed">
                  {promo.desc}
                </p>

                {/* Mini Badges */}
                <div className="flex items-center gap-2 mt-2">
                  {promo.turnover && (
                    <span className="text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#1f1f1f] text-purple-300 border border-purple-500/20">
                      เทิร์น {promo.turnover}
                    </span>
                  )}
                  {promo.minDeposit !== undefined && (
                    <span className="text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-md bg-white/5 text-zinc-300">
                      ฝากขั้นต่ำ {promo.minDeposit > 0 ? `฿${promo.minDeposit}` : "ไม่มีขั้นต่ำ"}
                    </span>
                  )}
                </div>
              </div>

              {/* Right Chevron Button */}
              <div className="shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/[0.04] group-hover:bg-purple-600/30 group-hover:text-white text-zinc-400 flex items-center justify-center transition-all">
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.2]" />
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* ========================================================= */}
      {/* 3. Promotion Detail Modal                                  */}
      {/* ========================================================= */}
      {selectedPromo && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-4 select-none animate-fade-in">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedPromo(null)}
          />

          {/* Dialog Container */}
          <div className="relative z-10 w-full max-w-[460px] bg-[#121212] border border-white/[0.08] rounded-[26px] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.9)] space-y-4 max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-purple-400 text-[#26262a]">
                <Sparkles className="w-3.5 h-3.5" />
                {selectedPromo.tag}
              </span>

              <button
                type="button"
                onClick={() => setSelectedPromo(null)}
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white flex items-center justify-center transition-all border-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Promo Title */}
            <div>
              <h2 className="text-lg sm:text-xl font-black text-white">
                {selectedPromo.title}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-300 mt-1 leading-relaxed">
                {selectedPromo.desc}
              </p>
            </div>

            {/* Spec Highlights Grid */}
            <div className="grid grid-cols-3 gap-2 py-1">
              <div className="p-2.5 rounded-xl bg-[#171717] text-center border border-white/[0.04]">
                <span className="text-[10px] text-zinc-400 block font-medium">
                  ฝากขั้นต่ำ
                </span>
                <span className="text-xs sm:text-sm font-extrabold text-white font-mono mt-0.5 block">
                  {selectedPromo.minDeposit ? `฿${selectedPromo.minDeposit}` : "ไม่จำกัด"}
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-[#171717] text-center border border-white/[0.04]">
                <span className="text-[10px] text-zinc-400 block font-medium">
                  โบนัสสูงสุด
                </span>
                <span className="text-xs sm:text-sm font-extrabold text-purple-300 font-mono mt-0.5 block truncate">
                  {selectedPromo.maxBonus || "ไม่อั้น"}
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-[#171717] text-center border border-white/[0.04]">
                <span className="text-[10px] text-zinc-400 block font-medium">
                  เทิร์นโอเวอร์
                </span>
                <span className="text-xs sm:text-sm font-extrabold text-emerald-400 font-mono mt-0.5 block">
                  {selectedPromo.turnover || "ไม่ติดเทิร์น"}
                </span>
              </div>
            </div>

            {/* Rules & Conditions */}
            {selectedPromo.rules && selectedPromo.rules.length > 0 && (
              <div className="rounded-2xl bg-[#151515] p-3.5 space-y-2 border border-white/[0.04]">
                <span className="text-xs font-extrabold text-white flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-purple-400" />
                  เงื่อนไขและข้อกำหนดโปรโมชั่น:
                </span>
                <ul className="space-y-1.5 text-xs text-zinc-400 list-disc list-inside">
                  {selectedPromo.rules.map((rule, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {rule}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Action Button: รับโปรโมชั่นนี้ */}
            <div className="pt-2">
              <button
                type="button"
                disabled={claimSuccess}
                onClick={() => handleClaimPromo(selectedPromo)}
                className="w-full h-12 rounded-xl button-dark-purple flex items-center justify-center gap-2 text-sm sm:text-base font-extrabold cursor-pointer border-0 active:scale-98 disabled:opacity-75"
              >
                {claimSuccess ? (
                  <span className="flex items-center gap-2 text-emerald-300">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>เลือกรับโปรโมชั่นนี้แล้ว! กำลังไปหน้าฝากเงิน...</span>
                  </span>
                ) : (
                  <>
                    <Gift className="w-4.5 h-4.5" />
                    <span>รับโปรโมชั่นนี้ (ไปหน้าฝากเงิน)</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. Global Modals */}
      <LoginModal
        isOpen={isLoginOpen || isRegisterOpen}
        onClose={() => {
          setIsLoginOpen(false);
          setIsRegisterOpen(false);
        }}
        onSwitchToRegister={() => {
          setIsLoginOpen(false);
          setIsRegisterOpen(true);
        }}
      />

      <ThemeCustomizerModal
        isOpen={isThemeModalOpen}
        onClose={() => setIsThemeModalOpen(false)}
        activeTheme="black-purple"
        onSelectTheme={() => setIsThemeModalOpen(false)}
      />

      <WalletModal
        isOpen={walletModal.isOpen}
        initialTab={walletModal.tab}
        initialSubTab={walletModal.subTab}
        onClose={() => setWalletModal({ isOpen: false })}
      />

      {/* 5. Floating Controls & Footer */}
      <FloatingControls
        onOpenTheme={() => setIsThemeModalOpen(true)}
        onOpenChat={() => alert("เชื่อมต่อฝ่ายบริการลูกค้า 24 ชั่วโมง")}
      />

      <Footer />
    </div>
  );
}
