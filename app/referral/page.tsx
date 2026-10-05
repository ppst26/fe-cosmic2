"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Users,
  Copy,
  Check,
  RotateCw,
  ArrowRight,
  Search,
  Share2,
  Coins,
  CheckCircle2,
  X,
  Sparkles,
  HelpCircle,
  TrendingUp,
  Gift,
  Flame,
  ChevronRight,
  Inbox,
  ArrowUpRight,
} from "lucide-react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { HeaderBar, Footer, FloatingControls } from "@/components/layout";
import { ThemeCustomizerModal } from "@/components/ThemeCustomizerModal";
import { useAuth } from "@/context/AuthContext";
import { useAuthUI } from "@/context/AuthUIContext";
import { useDeposit } from "@/context/DepositContext";
import { useToast } from "@/context/ToastContext";

type TimeFilter = "all" | "today" | "last_week" | "last_month";

interface CommissionRecord {
  id: string;
  category: string;
  categoryName: string;
  betAmount: number;
  rate: string;
  commission: number;
  friendsCount: number;
}

export default function ReferralPage() {
  const { user } = useAuth();

  // Active time filter
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("all");

  // Search filter query
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Balances
  const [withdrawableCommission, setWithdrawableCommission] = useState<number>(1280.0);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Copy state
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const { showToast } = useToast();

  // Modals
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);
  const [withdrawAmountInput, setWithdrawAmountInput] = useState("");
  const [isWithdrawSuccess, setIsWithdrawSuccess] = useState(false);
  const [isGuideModalOpen, setIsGuideModalOpen] = useState(false);

  const { openLogin, openRegister } = useAuthUI();
  const { openDeposit, openWithdraw } = useDeposit();
  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);

  const usernameVal = user?.username || "demolege854905112";
  const referralLink = `https://demo-legend.ctmx.live/?prefix=${usernameVal}`;
  const shortAffLink = `https://demo-legend.ctmx.live/aff/${usernameVal}`;

  const handleCopy = (text: string, key: string) => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedKey(key);
      showToast("คัดลอกลิงก์สำเร็จแล้ว!", "success");
      setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  const handleRefreshBalance = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      showToast("อัปเดตยอดรายได้ล่าสุดเรียบร้อย", "success");
    }, 600);
  };

  const handleWithdrawCommission = () => {
    const val = parseFloat(withdrawAmountInput || withdrawableCommission.toString());
    if (!val || val <= 0) {
      alert("กรุณาระบุจำนวนเงินที่ต้องการถอน");
      return;
    }
    if (val > withdrawableCommission) {
      alert("ยอดเงินรายได้ที่ถอนได้ไม่เพียงพอ");
      return;
    }

    setIsWithdrawSuccess(true);
    setTimeout(() => {
      setWithdrawableCommission((prev) => Math.max(0, prev - val));
      setIsWithdrawSuccess(false);
      setIsWithdrawModalOpen(false);
      setWithdrawAmountInput("");
      showToast(`โอนรายได้ ฿${val.toLocaleString()} เข้ากระเป๋าหลักเรียบร้อยแล้ว!`, "success");
    }, 1200);
  };

  // Mock Commission Breakdown Data
  const commissionData: Record<TimeFilter, CommissionRecord[]> = {
    all: [
      {
        id: "c1",
        category: "slot",
        categoryName: "เกมสล็อต (Slot)",
        betAmount: 120500,
        rate: "0.8%",
        commission: 964,
        friendsCount: 14,
      },
      {
        id: "c2",
        category: "casino",
        categoryName: "คาสิโนสด (Live Casino)",
        betAmount: 45200,
        rate: "0.5%",
        commission: 226,
        friendsCount: 8,
      },
      {
        id: "c3",
        category: "sport",
        categoryName: "เดิมพันกีฬา (Sportsbook)",
        betAmount: 18000,
        rate: "0.5%",
        commission: 90,
        friendsCount: 4,
      },
    ],
    today: [
      {
        id: "c1-today",
        category: "slot",
        categoryName: "เกมสล็อต (Slot)",
        betAmount: 15400,
        rate: "0.8%",
        commission: 123.2,
        friendsCount: 3,
      },
      {
        id: "c2-today",
        category: "casino",
        categoryName: "คาสิโนสด (Live Casino)",
        betAmount: 6800,
        rate: "0.5%",
        commission: 34,
        friendsCount: 2,
      },
    ],
    last_week: [
      {
        id: "c1-week",
        category: "slot",
        categoryName: "เกมสล็อต (Slot)",
        betAmount: 64200,
        rate: "0.8%",
        commission: 513.6,
        friendsCount: 9,
      },
      {
        id: "c2-week",
        category: "casino",
        categoryName: "คาสิโนสด (Live Casino)",
        betAmount: 22100,
        rate: "0.5%",
        commission: 110.5,
        friendsCount: 5,
      },
      {
        id: "c3-week",
        category: "sport",
        categoryName: "เดิมพันกีฬา (Sportsbook)",
        betAmount: 8500,
        rate: "0.5%",
        commission: 42.5,
        friendsCount: 2,
      },
    ],
    last_month: [
      {
        id: "c1-month",
        category: "slot",
        categoryName: "เกมสล็อต (Slot)",
        betAmount: 98000,
        rate: "0.8%",
        commission: 784,
        friendsCount: 12,
      },
      {
        id: "c2-month",
        category: "casino",
        categoryName: "คาสิโนสด (Live Casino)",
        betAmount: 32000,
        rate: "0.5%",
        commission: 160,
        friendsCount: 6,
      },
    ],
  };

  const currentRecords = commissionData[timeFilter].filter((r) =>
    r.categoryName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalBetAmount = currentRecords.reduce((acc, curr) => acc + curr.betAmount, 0);
  const totalCommission = currentRecords.reduce((acc, curr) => acc + curr.commission, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-white">
      {/* 1. Global Header Bar */}
      <HeaderBar
        onOpenLogin={openLogin}
        onOpenRegister={openRegister}
        onOpenTheme={() => setIsThemeModalOpen(true)}
        onOpenDeposit={openDeposit}
        onOpenWithdraw={openWithdraw}
      />

      {/* 2. Main Referral Content Container (Combined into ONE cohesive page) */}
      <main className="flex-1 w-full max-w-[560px] mx-auto px-3.5 sm:px-5 py-3 sm:py-5 space-y-4">
        {/* ========================================================= */}
        {/* A. Reusable Breadcrumbs (กิจกรรม / แชร์รับรายได้ / ชวนเพื่อนรับรายได้) */}
        {/* ========================================================= */}
        <Breadcrumb
          items={[
            { label: "กิจกรรม", href: "/" },
            { label: "แชร์รับรายได้", href: "/referral" },
            { label: "ชวนเพื่อนรับรายได้" },
          ]}
          shareTitle="ชวนเพื่อนรับรายได้ ค่าคอมมิชชั่นสูงสุด 0.8% XGAMBET"
        />

        {/* ========================================================= */}
        {/* B. HERO CARD: เชิญเพื่อนได้ไม่จำกัด! (ตามภาพ Screenshot 1) */}
        {/* ========================================================= */}
        <div className="relative rounded-[24px] bg-gradient-to-br from-[#1b1b1b] via-[#151515] to-[#121212] border border-white/[0.08] p-4 sm:p-5 shadow-[0_10px_35px_rgba(0,0,0,0.6)] overflow-hidden">
          {/* Subtle Ambient Light Glows */}
          <div className="absolute top-0 right-0 w-44 h-44 bg-purple-600/15 rounded-full filter blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-pink-600/10 rounded-full filter blur-xl pointer-events-none" />

          {/* Top Row: Title, Subtitle, and 3D Asset */}
          <div className="relative z-10 flex items-start justify-between gap-3 mb-4">
            <div className="flex-1 min-w-0 pr-1">
              <h2 className="text-xl sm:text-2xl font-black text-white leading-tight tracking-tight">
                เชิญเพื่อนได้ไม่จำกัด!
              </h2>

              <p className="text-xs sm:text-[13px] text-zinc-300 font-medium mt-1.5 leading-relaxed">
                คุณจะได้รับโบนัส <br className="sm:hidden" />
                จากการใช้งานของผู้ใช้ใหม่เท่านั้น
              </p>

              <div className="inline-flex items-center gap-1.5 mt-2.5 px-2.5 py-1 rounded-full bg-purple-400 border border-purple-500/30 text-[11px] font-extrabold text-[#26262a]">
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                <span>ค่าคอมฯ สูงสุด 0.8% ทุกยอดแทง</span>
              </div>
            </div>

            {/* 3D Money Bag Graphic Asset */}
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 shrink-0 -mr-2 -mt-2">
              <Image
                src="/assets/referral-money-bag.png"
                alt="เชิญเพื่อนรับโบนัส"
                fill
                priority
                className="object-contain filter drop-shadow-[0_8px_20px_rgba(249,201,60,0.35)] transform hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>

          {/* Bottom Row: ลิงก์ชวนเพื่อน Input & ปุ่มคัดลอก (ตรงตาม Screenshot 1) */}
          <div className="relative z-10 pt-1">
            <span className="text-xs font-bold text-zinc-400 block mb-1.5">
              ลิงก์ชวนเพื่อน
            </span>

            <div className="flex items-center gap-2 rounded-2xl bg-[#0e0e0e]/90 p-1.5 border border-white/[0.06] focus-within:border-purple-500/50 transition-colors">
              <input
                type="text"
                readOnly
                value={referralLink}
                className="flex-1 bg-transparent px-2.5 text-xs sm:text-[13px] text-zinc-200 font-mono outline-none truncate select-all"
              />

              <button
                type="button"
                onClick={() => handleCopy(referralLink, "hero-ref")}
                className="button-dark-purple py-2 px-4 rounded-xl text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5 shrink-0 cursor-pointer border-0 active:scale-95"
              >
                {copiedKey === "hero-ref" ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-300" />
                    <span>คัดลอกแล้ว</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>คัดลอก</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* C. CARD: รายได้จากเครือข่าย (ตามภาพ Screenshot 2)         */}
        {/* ========================================================= */}
        <div className="rounded-[22px] bg-[#151515] p-4 sm:p-5 border border-white/[0.04] space-y-3.5 shadow-sm">
          {/* Header Title Center Badge */}
          <div className="text-center pb-0.5">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#1b1b1b] border border-white/[0.06] text-xs sm:text-sm font-black text-white tracking-wide">
              รายได้จากเครือข่าย
            </span>
          </div>

          {/* 1. Box: รายได้ที่ถอนได้ & ปุ่มถอนรายได้ */}
          <div className="rounded-2xl bg-[#121212] p-3.5 sm:p-4 flex items-center justify-between border border-white/[0.04]">
            <div>
              <span className="text-[11px] sm:text-xs font-bold text-zinc-400 block">
                รายได้ที่ถอนได้
              </span>
              <div className="flex items-baseline gap-1.5 mt-0.5">
                <span className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight">
                  {withdrawableCommission.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
                <button
                  type="button"
                  onClick={handleRefreshBalance}
                  className={`text-zinc-400 hover:text-purple-300 transition-colors p-1 bg-transparent border-0 cursor-pointer ${
                    isRefreshing ? "animate-spin" : ""
                  }`}
                  title="รีเฟรชยอดเงิน"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Action Button: ถอนรายได้ (Electric Vivid Purple) */}
            <button
              type="button"
              onClick={() => {
                setWithdrawAmountInput(withdrawableCommission.toString());
                setIsWithdrawModalOpen(true);
              }}
              className="button-dark-purple py-2.5 px-4 sm:px-5 rounded-xl text-xs sm:text-[13px] font-extrabold flex items-center gap-1.5 cursor-pointer border-0 active:scale-95"
            >
              <span>ถอนรายได้</span>
            </button>
          </div>

          {/* 2. Box: ลิงก์แนะนำเพื่อน (Secondary Link) */}
          <div className="rounded-xl bg-[#1b1b1b] p-3 flex items-center justify-between gap-2 border border-white/[0.02]">
            <span className="text-xs font-bold text-zinc-300 shrink-0">
              ลิงก์แนะนำเพื่อน
            </span>
            <span className="text-xs font-mono text-zinc-400 truncate max-w-[55%] sm:max-w-[65%]">
              {shortAffLink}
            </span>
            <button
              type="button"
              onClick={() => handleCopy(shortAffLink, "sec-link")}
              className="text-zinc-400 hover:text-purple-300 p-1 bg-transparent border-0 cursor-pointer shrink-0"
              title="คัดลอกลิงก์"
            >
              {copiedKey === "sec-link" ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* 3. Row: วิธีการสร้างเครือข่าย */}
          <div
            onClick={() => setIsGuideModalOpen(true)}
            className="rounded-xl bg-[#1b1b1b] hover:bg-[#212121] p-3 flex items-center justify-between cursor-pointer transition-colors border border-white/[0.02]"
          >
            <span className="text-xs sm:text-[13px] font-extrabold text-white">
              วิธีการสร้างเครือข่าย
            </span>
            <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-zinc-300 hover:text-white">
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* D. TIME FILTER TABS: [ทั้งหมด] [วันนี้] [สัปดาห์] [เดือน]     */}
        {/* ========================================================= */}
        <div className="grid grid-cols-4 gap-1 p-1 rounded-2xl bg-[#161616] border border-white/[0.04]">
          <button
            type="button"
            onClick={() => setTimeFilter("all")}
            className={`py-2 px-1 text-center rounded-xl text-xs sm:text-[13px] font-extrabold transition-all cursor-pointer border-0 active:scale-95 ${
              timeFilter === "all"
                ? "button-dark-purple text-white shadow-none"
                : "bg-transparent text-zinc-400 hover:text-white"
            }`}
          >
            ทั้งหมด
          </button>

          <button
            type="button"
            onClick={() => setTimeFilter("today")}
            className={`py-2 px-1 text-center rounded-xl text-xs sm:text-[13px] font-extrabold transition-all cursor-pointer border-0 active:scale-95 ${
              timeFilter === "today"
                ? "button-dark-purple text-white shadow-none"
                : "bg-transparent text-zinc-400 hover:text-white"
            }`}
          >
            วันนี้
          </button>

          <button
            type="button"
            onClick={() => setTimeFilter("last_week")}
            className={`py-2 px-1 text-center rounded-xl text-xs sm:text-[13px] font-extrabold transition-all cursor-pointer border-0 active:scale-95 ${
              timeFilter === "last_week"
                ? "button-dark-purple text-white shadow-none"
                : "bg-transparent text-zinc-400 hover:text-white"
            }`}
          >
            สัปดาห์ที่แล้ว
          </button>

          <button
            type="button"
            onClick={() => setTimeFilter("last_month")}
            className={`py-2 px-1 text-center rounded-xl text-xs sm:text-[13px] font-extrabold transition-all cursor-pointer border-0 active:scale-95 ${
              timeFilter === "last_month"
                ? "button-dark-purple text-white shadow-none"
                : "bg-transparent text-zinc-400 hover:text-white"
            }`}
          >
            เดือนที่แล้ว
          </button>
        </div>

        {/* ========================================================= */}
        {/* E. CARD: รายได้จากเครือข่ายทั้งหมด                           */}
        {/* ========================================================= */}
        <div className="rounded-[20px] bg-[#151515] p-4 flex items-center justify-between border border-white/[0.04] shadow-sm">
          <div>
            <span className="text-xs font-bold text-zinc-400 block">
              รายได้จากเครือข่ายทั้งหมด
            </span>
            <span className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight block mt-0.5">
              {totalCommission.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
          </div>

          <div className="text-right">
            <span className="text-sm font-extrabold text-purple-300 block">
              +15.8%
            </span>
            <span className="text-[11px] text-zinc-400 font-medium block">
              จากเดือนที่แล้ว
            </span>
          </div>
        </div>

        {/* ========================================================= */}
        {/* F. TABLE SECTION: รายละเอียดการทำรายได้                    */}
        {/* ========================================================= */}
        <div className="space-y-2.5 pt-1">
          {/* Section Header */}
          <div className="flex items-center justify-between px-1">
            <h3 className="text-sm sm:text-base font-extrabold text-white">
              รายละเอียดการทำรายได้
            </h3>

            <button
              type="button"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#161616] hover:bg-[#1f1f1f] text-xs font-bold text-zinc-300 hover:text-white border border-white/[0.06] transition-all cursor-pointer"
            >
              <span>ค้นหา</span>
              <Search className="w-3.5 h-3.5 text-purple-400" />
            </button>
          </div>

          {/* Search Input Filter (if toggled) */}
          {isSearchOpen && (
            <div className="rounded-xl bg-[#161616] p-2 border border-purple-500/30 animate-fade-in">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="พิมพ์ค้นหาตามประเภทเกม (เช่น สล็อต, คาสิโน)"
                className="w-full h-9 px-3 rounded-lg bg-[#0d0d0d] text-white text-xs outline-none focus:ring-1 focus:ring-purple-500"
              />
            </div>
          )}

          {/* Table Container */}
          <div className="rounded-[22px] bg-[#151515] overflow-hidden border border-white/[0.04] shadow-sm">
            {/* Table Header: ประเภท | ยอดแทง | รายได้ */}
            <div className="grid grid-cols-3 bg-[#1b1b1b] px-4 py-3 text-xs font-black text-zinc-300">
              <div className="text-left">ประเภท</div>
              <div className="text-center">ยอดแทง</div>
              <div className="text-right">รายได้</div>
            </div>

            {/* Table Rows or Empty State */}
            {currentRecords.length > 0 ? (
              <div className="divide-y divide-white/[0.04]">
                {currentRecords.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-3 px-4 py-3.5 items-center hover:bg-[#191919] transition-colors text-xs"
                  >
                    <div className="text-left">
                      <span className="font-extrabold text-white block">
                        {item.categoryName}
                      </span>
                      <span className="text-[10px] text-zinc-400 block mt-0.5">
                        เพื่อน {item.friendsCount} คน • อัตรา {item.rate}
                      </span>
                    </div>

                    <div className="text-center font-mono font-bold text-zinc-300">
                      ฿{item.betAmount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                    </div>

                    <div className="text-right font-mono font-black text-purple-300">
                      +฿{item.commission.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                    </div>
                  </div>
                ))}

                {/* Total Summary Footer Row */}
                <div className="grid grid-cols-3 bg-[#131313] px-4 py-3 text-xs font-black text-white">
                  <div className="text-left text-purple-300">รวมทั้งหมด</div>
                  <div className="text-center font-mono text-zinc-300">
                    ฿{totalBetAmount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </div>
                  <div className="text-right font-mono text-purple-300">
                    +฿{totalCommission.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </div>
                </div>
              </div>
            ) : (
              /* Empty State (ตรงตาม Screenshot 2) */
              <div className="py-12 px-4 flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-2">
                  <Inbox className="w-8 h-8 stroke-[1.5]" />
                </div>
                <span className="text-xs sm:text-sm font-bold text-zinc-400">
                  ไม่พบข้อมูล
                </span>
                <span className="text-[11px] text-zinc-500 mt-0.5">
                  ยังไม่มีรายการรายได้ในช่วงเวลาที่เลือก
                </span>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* ========================================================= */}
      {/* 3. MODALS: ถอนรายได้ & วิธีการสร้างเครือข่าย                */}
      {/* ========================================================= */}

      {/* 3.1 Modal: ถอนรายได้เข้ากระเป๋าหลัก */}
      {isWithdrawModalOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-3 select-none animate-fade-in">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsWithdrawModalOpen(false)}
          />
          <div className="relative z-10 w-full max-w-[420px] bg-[#121212] border border-white/[0.08] rounded-[26px] p-5 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
              <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                <Coins className="w-4 h-4 text-purple-400" />
                <span>ถอนรายได้คอมมิชชั่น</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsWithdrawModalOpen(false)}
                className="text-zinc-400 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="p-3 rounded-2xl bg-[#1b1b1b] border border-white/[0.04] text-center">
                <span className="text-xs text-zinc-400 font-bold block mb-1">
                  ยอดรายได้ที่ถอนได้
                </span>
                <span className="text-3xl font-black text-purple-300 font-mono">
                  ฿{withdrawableCommission.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </span>
              </div>

              <div>
                <label className="text-xs text-zinc-400 font-bold block mb-1.5">
                  ระบุจำนวนเงินที่ต้องการถอนเข้ากระเป๋าหลัก (บาท)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={withdrawAmountInput}
                    onChange={(e) => setWithdrawAmountInput(e.target.value)}
                    className="flex-1 h-11 px-3.5 rounded-xl bg-[#1b1b1b] border border-white/10 text-white font-mono text-sm outline-none focus:border-purple-500"
                  />
                  <button
                    type="button"
                    onClick={() => setWithdrawAmountInput(withdrawableCommission.toString())}
                    className="h-11 px-3 rounded-xl bg-purple-400 text-[#26262a] text-xs font-bold hover:bg-purple-500/30 transition-colors"
                  >
                    ทั้งหมด
                  </button>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-purple-950/40 border border-purple-500/20 text-[11px] text-purple-300">
                ✨ ยอดเงินจะถูกโอนเข้าสู่กระเป๋าหลักทันที สามารถนำไปเล่นเกมหรือถอนเงินสดได้โดยตรง
              </div>
            </div>

            <button
              type="button"
              disabled={isWithdrawSuccess}
              onClick={handleWithdrawCommission}
              className="w-full h-12 rounded-xl button-dark-purple text-sm font-extrabold cursor-pointer border-0 mt-2 flex items-center justify-center gap-2"
            >
              {isWithdrawSuccess ? (
                <span className="flex items-center gap-2 text-emerald-300">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>ถอนรายได้สำเร็จ! โอนเข้ากระเป๋าเรียบร้อย</span>
                </span>
              ) : (
                <>
                  <ArrowUpRight className="w-4.5 h-4.5" />
                  <span>ยืนยันถอนรายได้เข้ากระเป๋า</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* 3.2 Modal: วิธีการสร้างเครือข่าย */}
      {isGuideModalOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-3 select-none animate-fade-in">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsGuideModalOpen(false)}
          />
          <div className="relative z-10 w-full max-w-[440px] bg-[#121212] border border-white/[0.08] rounded-[26px] p-5 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
              <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>วิธีการสร้างเครือข่ายรับรายได้</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsGuideModalOpen(false)}
                className="text-zinc-400 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs sm:text-[13px] leading-relaxed">
              {/* Step 1 */}
              <div className="p-3 rounded-2xl bg-[#1b1b1b] border border-white/[0.04] space-y-1">
                <span className="font-black text-purple-300 block">
                  1. คัดลอกลิงก์หรือรหัสแนะนำของคุณ
                </span>
                <p className="text-zinc-300">
                  นำลิงก์ชวนเพื่อนของคุณไปส่งต่อให้เพื่อน หรือโพสต์แชร์ผ่านช่องทางโซเชียลมีเดีย เช่น Facebook, TikTok, LINE, Telegram
                </p>
              </div>

              {/* Step 2 */}
              <div className="p-3 rounded-2xl bg-[#1b1b1b] border border-white/[0.04] space-y-1">
                <span className="font-black text-purple-300 block">
                  2. เพื่อนสมัครสมาชิกและเริ่มเล่นเกม
                </span>
                <p className="text-zinc-300">
                  เมื่อเพื่อนกดสมัครผ่านลิงก์ของคุณ เพื่อนจะถูกบันทึกเป็นสมาชิกในเครือข่ายของคุณทันทีโดยอัตโนมัติ
                </p>
              </div>

              {/* Step 3 */}
              <div className="p-3 rounded-2xl bg-[#1b1b1b] border border-white/[0.04] space-y-1">
                <span className="font-black text-purple-300 block">
                  3. รับค่าคอมมิชชั่นตลอดชีพ
                </span>
                <p className="text-zinc-300">
                  รับส่วนแบ่งค่าคอมมิชชั่นสูงสุด 0.8% จากทุกยอดเดิมพันของเพื่อน ไม่ว่าเพื่อนจะเล่นได้หรือเล่นเสีย คำนวณรายได้ให้ทุกวันและถอนเงินสดได้จริง
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsGuideModalOpen(false)}
              className="w-full h-11 rounded-xl button-dark-purple text-xs sm:text-sm font-extrabold cursor-pointer border-0 mt-2"
            >
              เข้าใจแล้ว เริ่มชวนเพื่อนเลย
            </button>
          </div>
        </div>
      )}

      {/* 4. Global Modals */}
      <ThemeCustomizerModal
        isOpen={isThemeModalOpen}
        onClose={() => setIsThemeModalOpen(false)}
        activeTheme="black-purple"
        onSelectTheme={() => setIsThemeModalOpen(false)}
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
