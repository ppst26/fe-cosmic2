"use client";

import React, { useState } from "react";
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

export interface ExchangePackage {
  id: string;
  credits: number;
  cost: number;
  popular?: boolean;
  visualIcon: string;
  visualColor: string;
}

const EXCHANGE_PACKAGES: ExchangePackage[] = [
  { id: "p1", credits: 50, cost: 1000, visualIcon: "🪙", visualColor: "from-zinc-400 to-zinc-600" },
  { id: "p2", credits: 100, cost: 2000, popular: true, visualIcon: "🪙", visualColor: "from-zinc-400 to-zinc-600" },
  { id: "p3", credits: 250, cost: 5000, visualIcon: "🪙", visualColor: "from-zinc-300 to-zinc-500" },
  { id: "p4", credits: 500, cost: 10000, visualIcon: "🪙", visualColor: "from-zinc-300 to-zinc-500" },
  { id: "p5", credits: 1000, cost: 20000, visualIcon: "💵", visualColor: "from-amber-400 to-amber-600" },
  { id: "p6", credits: 2000, cost: 40000, visualIcon: "💵", visualColor: "from-amber-400 to-amber-600" },
  { id: "p7", credits: 3000, cost: 60000, visualIcon: "💰", visualColor: "from-yellow-400 to-amber-500" },
  { id: "p8", credits: 5000, cost: 100000, visualIcon: "💰", visualColor: "from-yellow-400 to-amber-500" },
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
                <div className="w-8 h-8 rounded-xl bg-purple-400 text-[#26262a] flex items-center justify-center text-sm">
                  💎
                </div>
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
              <div className="text-2xl sm:text-3xl font-black font-mono text-purple-300 tracking-tight">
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
              <Calendar className="w-4 h-4 text-purple-400" />
              <span className="text-zinc-300">วันนี้</span>
              <span className="font-bold text-white font-mono bg-[#1e1e1e] px-2 py-0.5 rounded-md">
                {dailyCount} / {dailyLimit}
              </span>
            </div>

            {/* Weekly Quota */}
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-purple-400" />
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
            <span className="text-purple-300 font-bold">อัตราแลก: 20 Gems = 1 เครดิต</span>
          </div>
        </div>

        {/* 4. Section Title: แลกเครดิต */}
        <div className="flex items-center justify-between mb-3 px-1">
          <div className="flex items-center gap-2">
            <h2 className="text-base sm:text-lg font-black text-white tracking-wide">
              แลกเครดิต
            </h2>
            <span className="px-2 py-0.5 rounded-full bg-purple-400 text-[#26262a] text-[10px] font-extrabold">
              8 รายการ
            </span>
          </div>
          <span className="text-xs text-zinc-400 font-medium">
            แลกได้ทันที ไม่ติดเทิร์น
          </span>
        </div>

        {/* 5. Exchange Packages Grid (3 Columns Mobile / Tablet) */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5 mb-5 select-none">
          {EXCHANGE_PACKAGES.map((pkg) => {
            const canAfford = diamonds >= pkg.cost;

            return (
              <div
                key={pkg.id}
                className={`relative rounded-[20px] bg-[#161616] p-3 sm:p-4 flex flex-col items-center justify-between text-center transition-all ${
                  canAfford
                    ? "hover:bg-[#1c1c1c] border-0"
                    : "opacity-65"
                }`}
              >
                {/* Popular Badge */}
                {pkg.popular && (
                  <span className="absolute -top-1.5 right-2 px-2 py-0.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-[#26262a] font-extrabold text-[9px] shadow-sm">
                    ยอดนิยม
                  </span>
                )}

                {/* 3D Tier Icon / Graphic */}
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#0d0d0d] flex items-center justify-center text-2xl sm:text-3xl my-1 shadow-inner">
                  {pkg.visualIcon}
                </div>

                {/* Credit Title */}
                <div className="mt-1">
                  <h3 className="text-xs sm:text-sm font-black text-white leading-tight">
                    {pkg.credits.toLocaleString("en-US")} เครดิต
                  </h3>

                  {/* Cost in Gems */}
                  <div className="flex items-center justify-center gap-1 mt-1">
                    <span className="text-xs">💎</span>
                    <span className="text-xs sm:text-[13px] font-black font-mono text-purple-300">
                      {pkg.cost.toLocaleString("en-US")}
                    </span>
                  </div>
                </div>

                {/* Action Button: แลก / ไม่พอ */}
                <div className="w-full mt-3">
                  {canAfford ? (
                    <button
                      type="button"
                      onClick={() => handleOpenConfirm(pkg)}
                      className="w-full h-8 sm:h-9 rounded-xl button-dark-purple text-xs sm:text-sm font-extrabold cursor-pointer border-0 active:scale-95 transition-transform flex items-center justify-center"
                    >
                      แลก
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="w-full h-8 sm:h-9 rounded-xl bg-[#1d1d1d] text-zinc-500 text-xs sm:text-sm font-extrabold cursor-not-allowed border-0 flex items-center justify-center"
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
              <div className="w-7 h-7 rounded-lg bg-purple-400 text-[#26262a] flex items-center justify-center text-xs">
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
                <li>อัตราแลกเปลี่ยนคงที่: <strong className="text-purple-300">20 เพชร = 1 เครดิต</strong></li>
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
          <div className="relative w-full max-w-[360px] rounded-[24px] bg-[#161616] p-5 sm:p-6 text-white shadow-[0_20px_50px_rgba(0,0,0,0.85)] animate-scale-up">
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
              <div className="w-14 h-14 rounded-2xl bg-purple-400 text-[#26262a] flex items-center justify-center text-3xl mx-auto mb-2">
                💎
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
                <span className="font-bold text-purple-300 font-mono">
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
