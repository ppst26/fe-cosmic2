"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { HeaderBar } from "@/components/layout/HeaderBar";
import { Footer } from "@/components/layout/Footer";
import {
  Sparkles,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Info,
  X,
  Coins,
  ArrowRight,
  TrendingUp,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";

const DIAMOND_GEM_SRC = "/assets/gems/diamond.avif";

/** ไอคอนเครดิต/เหรียญ — จำนวนน้อย → มาก (coins1 → coins4) */
const COIN_PACK_ART = {
  small: "/assets/coins/coins1.webp",
  medium: "/assets/coins/coins2.webp",
  large: "/assets/coins/coins3.webp",
  mega: "/assets/coins/coins4.webp",
} as const;

/** ไอคอนเพชรมาตรฐานหน้าร้านค้า — ใช้ public/assets/gems/diamond.avif */
function DiamondGemIcon({
  boxClassName = "relative h-4 w-4 shrink-0",
  sizes = "16px",
}: {
  boxClassName?: string;
  sizes?: string;
}) {
  return (
    <span className={boxClassName} aria-hidden="true">
      <Image src={DIAMOND_GEM_SRC} alt="" fill sizes={sizes} className="object-contain" />
    </span>
  );
}

/** ภาพกองเหรียญ/ธนิบัตในการ์ดแพ็ก — จาก public/assets/coins */
function CoinPackArt({
  src,
  boxClassName = "relative h-12 w-12 shrink-0 sm:h-14 sm:w-14",
}: {
  src: string;
  boxClassName?: string;
}) {
  return (
    <span className={boxClassName} aria-hidden="true">
      <Image src={src} alt="" fill sizes="56px" className="object-contain object-center drop-shadow-[0_6px_12px_rgba(0,0,0,0.35)]" />
    </span>
  );
}

export interface ExchangePackage {
  id: string;
  credits: number;
  cost: number;
  popular?: boolean;
  coinArt: (typeof COIN_PACK_ART)[keyof typeof COIN_PACK_ART];
}

const EXCHANGE_PACKAGES: ExchangePackage[] = [
  { id: "p1", credits: 50, cost: 1000, coinArt: COIN_PACK_ART.small },
  { id: "p2", credits: 100, cost: 2000, popular: true, coinArt: COIN_PACK_ART.small },
  { id: "p3", credits: 250, cost: 5000, coinArt: COIN_PACK_ART.medium },
  { id: "p4", credits: 500, cost: 10000, coinArt: COIN_PACK_ART.medium },
  { id: "p5", credits: 1000, cost: 20000, coinArt: COIN_PACK_ART.large },
  { id: "p6", credits: 2000, cost: 40000, coinArt: COIN_PACK_ART.large },
  { id: "p7", credits: 3000, cost: 60000, coinArt: COIN_PACK_ART.mega },
  { id: "p8", credits: 5000, cost: 100000, coinArt: COIN_PACK_ART.mega },
];

export default function ShopPage() {
  const { user } = useAuth();

  // Dynamic user diamonds with fallback
  const [diamonds, setDiamonds] = useState<number>(user?.diamonds ?? 12500);
  const [dailyCount, setDailyCount] = useState<number>(1);
  const dailyLimit = 3;
  const [weeklyCount, setWeeklyCount] = useState<number>(2);
  const weeklyLimit = 10;

  // Selected package for confirmation modal
  const [selectedPkg, setSelectedPkg] = useState<ExchangePackage | null>(null);
  const [isRedeeming, setIsRedeeming] = useState(false);
  const { showToast } = useToast();

  // Accordion state
  const [isTermsOpen, setIsTermsOpen] = useState(false);

  const handleOpenConfirm = (pkg: ExchangePackage) => {
    if (diamonds < pkg.cost) return;
    if (dailyCount >= dailyLimit) {
      showToast(
        "คุณใช้โควตาการแลกรายวันครบแล้ว (3/3 ครั้ง) ระบบจะรีเซ็ตสิทธิ์เวลา 00:00 น.",
        "error",
      );
      return;
    }
    setSelectedPkg(pkg);
  };

  const handleConfirmExchange = () => {
    if (!selectedPkg) return;
    setIsRedeeming(true);

    setTimeout(() => {
      setDiamonds((prev) => Math.max(0, prev - selectedPkg.cost));
      setDailyCount((prev) => prev + 1);
      setWeeklyCount((prev) => prev + 1);
      setIsRedeeming(false);
      showToast(
        `แลกสำเร็จ! ได้รับ +฿${selectedPkg.credits.toLocaleString("en-US")} เข้าสู่กระเป๋าแล้ว`,
        "success",
      );
      setSelectedPkg(null);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white flex flex-col selection:bg-purple-500 selection:text-[#26262a]">
      {/* 1. Global Header Bar */}
      <HeaderBar />

      <main className="flex-1 w-full max-w-2xl mx-auto px-3.5 sm:px-5 py-3 sm:py-5">
        {/* 2. Breadcrumbs Bar */}
        <Breadcrumb
          items={[
            { label: "หน้าแรก", href: "/" },
            { label: "ร้านค้าเพชร" },
          ]}
          shareTitle="ร้านค้าเพชร แลกเครดิตฟรี - XGAMBET PRO"
        />

        {/* 3. Diamonds Overview Banner (Black-Purple Solid Theme) */}
        <div className="rounded-[22px] bg-[#161616] p-4 sm:p-5 mt-2 mb-5 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)]">
          {/* Top Row: Balance Header */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <DiamondGemIcon boxClassName="relative h-8 w-8 shrink-0 sm:h-9 sm:w-9" sizes="36px" />
                <h1 className="text-lg sm:text-xl font-black text-white tracking-wide">
                  เพชรคงเหลือ
                </h1>
              </div>
              <p className="text-xs sm:text-[13px] text-zinc-400 mt-1">
                แลกเพชรเป็นเครดิตและรางวัลทันใจ
              </p>
            </div>

            {/* Right Diamond Counter */}
            <div className="text-right">
              <div className="text-2xl sm:text-3xl font-black font-mono text-display-accent tracking-tight">
                {diamonds.toLocaleString("en-US")}
              </div>
              <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                เพชร
              </span>
            </div>
          </div>

          {/* Divider */}
          <div className="h-[1px] bg-white/[0.06] my-3.5" />

          {/* Quota Indicators */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-[13px]">
            {/* Daily Quota */}
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-icon-accent" />
              <span className="text-zinc-300">วันนี้</span>
              <span className="font-bold text-white font-mono bg-[#1e1e1e] px-2 py-0.5 rounded-md">
                {dailyCount} / {dailyLimit}
              </span>
            </div>

            {/* Weekly Quota */}
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-icon-accent" />
              <span className="text-zinc-300">สัปดาห์นี้</span>
              <span className="font-bold text-white font-mono bg-[#1e1e1e] px-2 py-0.5 rounded-md">
                {weeklyCount} / {weeklyLimit}
              </span>
            </div>
          </div>

          {/* Rules Micro-Text */}
          <div className="mt-3 pt-2.5 border-t border-white/[0.04] text-[11px] text-zinc-400 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>รีเซ็ตรายวัน 00:00</span>
            <span>•</span>
            <span>รีเซ็ตรายสัปดาห์ทุกวันจันทร์ 00:00</span>
            <span>•</span>
            <span className="text-meta-gold font-bold">อัตราแลก: 20 Gems = 1 เครดิต</span>
          </div>
        </div>

        {/* 4. Section Title: แลกเครดิต */}
        <div className="flex items-center justify-between mb-3 px-1">
          <div className="flex items-center gap-2">
            <h2 className="text-base sm:text-lg font-black text-white tracking-wide">
              แลกเครดิต
            </h2>
            <span className="badge-pill-accent px-2 py-0.5 text-[10px] font-extrabold">
              8 รายการ
            </span>
          </div>
          <span className="text-xs text-zinc-400 font-medium">
            แลกได้ทันที ไม่ติดเทิร์น
          </span>
        </div>

        {/* 5. Exchange Packages Grid — 4 คอลัมน์ */}
        <div className="grid grid-cols-4 gap-1.5 sm:gap-2.5 mb-5 select-none">
          {EXCHANGE_PACKAGES.map((pkg) => {
            const canAfford = diamonds >= pkg.cost;

            return (
              <div
                key={pkg.id}
                className={`relative rounded-2xl bg-[#161616] p-2 sm:p-2.5 flex flex-col items-center justify-between text-center transition-all ${
                  canAfford
                    ? "hover:bg-[#1c1c1c] border-0"
                    : "opacity-65"
                }`}
              >
                {/* Popular Badge */}
                {pkg.popular && (
                  <span className="absolute -top-1 left-1/2 z-[1] -translate-x-1/2 whitespace-nowrap px-1.5 py-px rounded-full bg-gradient-to-r from-[var(--brand-violet-600)] to-[var(--brand-violet-500)] text-white font-extrabold text-[7px] sm:text-[8px] shadow-sm">
                    ยอดนิยม
                  </span>
                )}

                {/* ภาพเครดิตตามระดับยอด (coins1 น้อย → coins4 มาก) */}
                <div className="my-0.5 flex min-h-[2.5rem] items-center justify-center sm:min-h-[2.75rem]">
                  <CoinPackArt
                    src={pkg.coinArt}
                    boxClassName="relative h-10 w-10 shrink-0 sm:h-11 sm:w-11"
                  />
                </div>

                {/* Credit Title */}
                <div className="mt-0.5 w-full min-w-0">
                  <h3 className="text-[9px] sm:text-[11px] font-black text-white leading-tight">
                    {pkg.credits.toLocaleString("en-US")} เครดิต
                  </h3>

                  {/* Cost in Gems */}
                  <div className="flex items-center justify-center gap-0.5 mt-0.5">
                    <DiamondGemIcon boxClassName="relative h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" sizes="14px" />
                    <span className="text-[9px] sm:text-[11px] font-black font-mono text-display-accent leading-none">
                      {pkg.cost.toLocaleString("en-US")}
                    </span>
                  </div>
                </div>

                {/* Action Button: แลก / ไม่พอ */}
                <div className="w-full mt-1.5 sm:mt-2">
                  {canAfford ? (
                    <button
                      type="button"
                      onClick={() => handleOpenConfirm(pkg)}
                      className="w-full h-7 sm:h-8 rounded-lg button-dark-purple text-[10px] sm:text-xs font-extrabold cursor-pointer border-0 active:scale-95 transition-transform flex items-center justify-center px-0.5"
                    >
                      แลก
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="w-full h-7 sm:h-8 rounded-lg bg-[#1d1d1d] text-zinc-500 text-[10px] sm:text-xs font-extrabold cursor-not-allowed border-0 flex items-center justify-center px-0.5"
                    >
                      ไม่พอ
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* 6. Terms & Conditions Accordion */}
        <div className="rounded-[20px] bg-[#161616] overflow-hidden my-3">
          <button
            type="button"
            onClick={() => setIsTermsOpen(!isTermsOpen)}
            className="w-full flex items-center justify-between p-4 text-left cursor-pointer hover:bg-white/[0.02] transition-colors border-0 bg-transparent"
          >
            <div className="flex items-center gap-2.5">
              <div className="icon-chip-accent w-7 h-7 rounded-lg text-xs">
                <Info className="w-4 h-4" />
              </div>
              <span className="text-sm font-bold text-zinc-200">
                เงื่อนไขการแลกรางวัล
              </span>
            </div>
            {isTermsOpen ? (
              <ChevronUp className="w-5 h-5 text-zinc-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-zinc-400" />
            )}
          </button>

          {isTermsOpen && (
            <div className="px-4 pb-4 pt-1 text-xs text-zinc-400 border-t border-white/[0.04] space-y-2 animate-fade-in">
              <ul className="space-y-1.5 list-disc list-inside text-zinc-300">
                <li>อัตราแลกเปลี่ยนคงที่: <strong className="text-meta-gold">20 เพชร = 1 เครดิต</strong></li>
                <li>จำกัดการแลกสูงสุด <strong>3 ครั้งต่อวัน</strong> และ <strong>10 ครั้งต่อสัปดาห์</strong></li>
                <li>เครดิตที่ได้รับจากการแลกจะเข้ากระเป๋าหลักทันที สามารถนำไปเล่นเกมหรือถอนเงินได้โดยไม่มีเงื่อนไขเทิร์นโอเวอร์</li>
                <li>ระบบจะรีเซ็ตโควตารายวันทุกเที่ยงคืน (00:00 น.) และรีเซ็ตโควตารายสัปดาห์ทุกคืนวันอาทิตย์ข้ามวันจันทร์ (00:00 น.)</li>
                <li>บริษัทขอสงวนสิทธิ์ในการเปลี่ยนแปลงเงื่อนไขหรืออัตราแลกเปลี่ยนโดยไม่ต้องแจ้งให้ทราบล่วงหน้า</li>
              </ul>
            </div>
          )}
        </div>
      </main>

      {/* 7. Exchange Confirmation Modal */}
      {selectedPkg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-[3px] animate-fade-in select-none">
          <div className="m-dialog-panel relative w-full max-w-[360px] rounded-[24px] p-5 text-white sm:p-6 animate-scale-up">
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedPkg(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#1e1e1e] hover:bg-[#282828] text-zinc-400 hover:text-white flex items-center justify-center border-0 cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header */}
            <div className="text-center pb-3">
              <div className="relative mx-auto mb-2 h-14 w-14 sm:h-16 sm:w-16">
                <DiamondGemIcon boxClassName="relative h-full w-full" sizes="64px" />
              </div>
              <h3 className="text-lg font-black text-white">ยืนยันการแลกเครดิต</h3>
              <p className="text-xs text-zinc-400 mt-0.5">ตรวจสอบรายละเอียดก่อนทำรายการ</p>
            </div>

            {/* Details Box */}
            <div className="my-3 p-3.5 rounded-2xl bg-[#0d0d0d] border-0 space-y-2.5 text-xs sm:text-[13px]">
              <div className="flex items-center justify-between text-zinc-400">
                <span>ใช้เพชร:</span>
                <span className="font-bold text-rose-400 font-mono text-sm">
                  - {selectedPkg.cost.toLocaleString("en-US")} เพชร
                </span>
              </div>
              <div className="flex items-center justify-between text-zinc-400">
                <span>ได้รับเครดิต:</span>
                <span className="font-black text-emerald-400 font-mono text-base">
                  + ฿{selectedPkg.credits.toLocaleString("en-US")}
                </span>
              </div>
              <div className="h-[1px] bg-white/[0.06] my-1" />
              <div className="flex items-center justify-between text-zinc-400">
                <span>เพชรคงเหลือหลังแลก:</span>
                <span className="font-bold text-display-accent font-mono">
                  {(diamonds - selectedPkg.cost).toLocaleString("en-US")} เพชร
                </span>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-2 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedPkg(null)}
                className="flex-1 h-11 rounded-xl bg-[#1e1e1e] hover:bg-[#282828] text-zinc-300 font-extrabold text-sm border-0 cursor-pointer transition-colors"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                onClick={handleConfirmExchange}
                disabled={isRedeeming}
                className="flex-1 h-11 rounded-xl button-dark-purple font-extrabold text-sm border-0 cursor-pointer active:scale-95 transition-transform"
              >
                {isRedeeming ? "กำลังแลก..." : "ยืนยันการแลก"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 9. Footer */}
      <Footer />
    </div>
  );
}
