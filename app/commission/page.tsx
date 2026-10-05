"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { HeaderBar } from "@/components/layout/HeaderBar";
import { Footer } from "@/components/layout/Footer";
import {
  Percent,
  Wallet,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  ChevronRight,
  TrendingDown,
  RotateCw,
  Coins,
  History,
  Sparkles,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";

type CommissionTab = "turnover" | "cashback";

export default function CommissionPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<CommissionTab>("turnover");

  // State for Claimable Amounts (with simulation support)
  const [turnoverAmount, setTurnoverAmount] = useState<number>(0.0);
  const [cashbackAmount, setCashbackAmount] = useState<number>(0.0);
  const [isClaiming, setIsClaiming] = useState<boolean>(false);
  const { showToast } = useToast();

  // History logs
  const [claimHistory, setClaimHistory] = useState([
    {
      id: "h1",
      date: "2026-09-28 23:59",
      type: "คืนยอดเล่น (Turnover)",
      rate: "0.5%",
      amount: 45.2,
      status: "สำเร็จ",
    },
    {
      id: "h2",
      date: "2026-09-22 00:00",
      type: "คืนยอดเสีย (Cashback)",
      rate: "5.0%",
      amount: 250.0,
      status: "สำเร็จ",
    },
  ]);

  const isCurrentClaimable = activeTab === "turnover" ? turnoverAmount > 0 : cashbackAmount > 0;
  const currentAmount = activeTab === "turnover" ? turnoverAmount : cashbackAmount;

  // Handle Claim
  const handleClaim = () => {
    if (!isCurrentClaimable || isClaiming) return;
    setIsClaiming(true);

    setTimeout(() => {
      const claimedVal = currentAmount;
      if (activeTab === "turnover") {
        setTurnoverAmount(0);
      } else {
        setCashbackAmount(0);
      }

      setClaimHistory((prev) => [
        {
          id: `h-${Date.now()}`,
          date: "เมื่อสักครู่",
          type: activeTab === "turnover" ? "คืนยอดเล่น (Turnover)" : "คืนยอดเสีย (Cashback)",
          rate: activeTab === "turnover" ? "0.5%" : "5.0%",
          amount: claimedVal,
          status: "สำเร็จ",
        },
        ...prev,
      ]);

      setIsClaiming(false);
      showToast(`รับเงินคืนสำเร็จ! +฿${claimedVal.toFixed(2)} เข้ากระเป๋าแล้ว`, "success");
    }, 700);
  };

  // Demo toggle to test claimable state
  const handleSimulateBonus = () => {
    if (activeTab === "turnover") {
      setTurnoverAmount(128.5);
    } else {
      setCashbackAmount(350.0);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white flex flex-col selection:bg-purple-500 selection:text-[#26262a]">
      {/* 1. Global Header Bar */}
      <HeaderBar />

      <main className="flex-1 w-full max-w-xl mx-auto px-3.5 sm:px-5 py-3 sm:py-5">
        {/* 2. Breadcrumbs Bar */}
        <Breadcrumb
          items={[
            { label: "หน้าแรก", href: "/" },
            { label: "รายได้คอมมิชชั่น" },
          ]}
          shareTitle="รายได้คอมมิชชั่น คืนยอดเล่น & คืนยอดเสีย - XGAMBET PRO"
        />

        {/* 3. Top Segmented Tabs (คืนยอดเล่น | คืนยอดเสีย) */}
        <div className="p-1 rounded-2xl bg-[#161616] flex items-center gap-1.5 my-3.5 select-none shadow-sm">
          <button
            type="button"
            onClick={() => setActiveTab("turnover")}
            className={`flex-1 h-11 rounded-xl font-bold text-sm transition-all cursor-pointer border-0 flex items-center justify-center gap-2 ${
              activeTab === "turnover"
                ? "bg-[#252525] text-white shadow-[0_2px_10px_rgba(0,0,0,0.4)]"
                : "text-zinc-400 hover:text-white bg-transparent"
            }`}
          >
            <span>คืนยอดเล่น</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-purple-400 text-[#26262a] font-extrabold font-mono">
              0.5%
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("cashback")}
            className={`flex-1 h-11 rounded-xl font-bold text-sm transition-all cursor-pointer border-0 flex items-center justify-center gap-2 ${
              activeTab === "cashback"
                ? "bg-[#252525] text-white shadow-[0_2px_10px_rgba(0,0,0,0.4)]"
                : "text-zinc-400 hover:text-white bg-transparent"
            }`}
          >
            <span>คืนยอดเสีย</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-extrabold font-mono">
              5%
            </span>
          </button>
        </div>

        {/* 4. Main Commission Card (ตรงตามภาพต้นแบบ 100%) */}
        <div className="rounded-[24px] bg-[#161616] p-5 sm:p-6 mb-4 shadow-[0_4px_24px_-2px_rgba(0,0,0,0.5)] border-0">
          {/* Top Section: Title & Amount */}
          <div className="flex items-start justify-between gap-3 pb-4">
            <div>
              <h2 className="text-base sm:text-lg font-black text-white tracking-wide">
                {activeTab === "turnover" ? "คืนยอดเล่น" : "คืนยอดเสีย"}
              </h2>
              <p className="text-xs sm:text-[13px] text-zinc-400 mt-0.5">
                {activeTab === "turnover"
                  ? "คืนจากยอดหมุนที่เล่น"
                  : "คืนเมื่อเล่นแล้วขาดทุนสุทธิ"}
              </p>
            </div>

            {/* Right Side: Currency & Status */}
            <div className="text-right">
              <div className="text-2xl sm:text-3xl font-black font-mono text-amber-400 tracking-tight">
                ฿ {currentAmount.toFixed(2)}
              </div>
              <span className="text-[11px] font-bold text-zinc-400 block mt-0.5">
                {currentAmount > 0 ? (
                  <span className="text-emerald-400 font-bold">มียอดพร้อมรับ</span>
                ) : (
                  "ยังไม่ได้รับ"
                )}
              </span>
            </div>
          </div>

          {/* Divider */}
          <div className="h-[1px] bg-white/[0.06] mb-4" />

          {/* Details Table Rows */}
          <div className="space-y-3.5 text-xs sm:text-[13.5px]">
            {/* Row 1: อัตราคืน */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-zinc-300 font-medium">
                <Percent className="w-4 h-4 text-purple-400" />
                <span>อัตราคืน</span>
              </div>
              <span className="font-extrabold font-mono text-white text-sm sm:text-base">
                {activeTab === "turnover" ? "0.5%" : "5%"}
              </span>
            </div>

            {/* Row 2: ขั้นต่ำ */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-zinc-300 font-medium">
                <Wallet className="w-4 h-4 text-purple-400" />
                <span>ขั้นต่ำ</span>
              </div>
              <span className="font-extrabold font-mono text-white text-sm sm:text-base">
                ฿ {activeTab === "turnover" ? "50.00" : "100.00"}
              </span>
            </div>

            {/* Row 3: สูงสุดต่อครั้ง */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-zinc-300 font-medium">
                <Wallet className="w-4 h-4 text-purple-400" />
                <span>สูงสุดต่อครั้ง</span>
              </div>
              <span className="font-extrabold font-mono text-white text-sm sm:text-base">
                ฿ 0.00
              </span>
            </div>

            {/* Row 4: รอบคำนวณ */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-zinc-300 font-medium">
                <Clock className="w-4 h-4 text-purple-400" />
                <span>รอบคำนวณ</span>
              </div>
              <span className="font-extrabold text-white text-xs sm:text-sm">
                {activeTab === "turnover" ? "ทุกวัน 00:00" : "ทุกจันทร์ 00:00"}
              </span>
            </div>
          </div>
        </div>

        {/* 5. Bottom Action Button */}
        <div className="space-y-2 mb-5">
          <button
            type="button"
            onClick={handleClaim}
            disabled={!isCurrentClaimable || isClaiming}
            className={`w-full h-12 rounded-xl text-[15px] font-extrabold flex items-center justify-center transition-all border-0 ${
              isCurrentClaimable
                ? "button-dark-purple cursor-pointer active:scale-98 shadow-md"
                : "bg-[#1d1d1d] text-zinc-500 cursor-not-allowed"
            }`}
          >
            {isClaiming ? (
              <span className="flex items-center gap-2">
                <RotateCw className="w-4 h-4 animate-spin" />
                <span>กำลังดำเนินการ...</span>
              </span>
            ) : isCurrentClaimable ? (
              <span>กดรับเงินคืน (฿{currentAmount.toFixed(2)})</span>
            ) : (
              <span>ยังไม่มียอดให้รับ</span>
            )}
          </button>

          {/* Quick Demo Helper (allows testing claim flow when 0 balance) */}
          <div className="text-center pt-1">
            <button
              type="button"
              onClick={handleSimulateBonus}
              className="text-[11px] text-purple-400/80 hover:text-purple-300 underline bg-transparent border-0 cursor-pointer"
            >
              [ทดสอบ: จำลองมียอดเงินคืนพร้อมกดรับ]
            </button>
          </div>
        </div>

        {/* 6. Claim History Section */}
        <div className="rounded-[22px] bg-[#161616] p-4 sm:p-5 mb-4">
          <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/[0.04]">
            <div className="flex items-center gap-2">
              <History className="w-4 h-4 text-purple-400" />
              <h3 className="text-sm font-bold text-white">ประวัติการรับเงินคืนล่าสุด</h3>
            </div>
            <span className="text-[11px] text-zinc-400 font-mono">
              {claimHistory.length} รายการ
            </span>
          </div>

          <div className="space-y-2">
            {claimHistory.map((item) => (
              <div
                key={item.id}
                className="p-3 rounded-xl bg-[#0d0d0d] flex items-center justify-between text-xs"
              >
                <div>
                  <div className="font-bold text-white">{item.type}</div>
                  <div className="text-[11px] text-zinc-500 mt-0.5">{item.date}</div>
                </div>

                <div className="text-right">
                  <div className="font-black font-mono text-emerald-400 text-sm">
                    +฿{item.amount.toFixed(2)}
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-bold">
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 7. Information & Rules Card */}
        <div className="rounded-[20px] bg-[#121212] p-4 text-xs text-zinc-400 space-y-2">
          <div className="flex items-center gap-1.5 text-zinc-300 font-bold text-xs">
            <HelpCircle className="w-4 h-4 text-purple-400" />
            <span>คำอธิบายการคืนยอด</span>
          </div>
          <ul className="space-y-1.5 text-[11px] sm:text-xs text-zinc-400 list-disc list-inside">
            <li>
              <strong>คืนยอดเล่น (Turnover):</strong> คำนวณจากยอดเทิร์นโอเวอร์รวมในระบบทุกการเดิมพัน รีเซ็ตและโอนยอดทุกเที่ยงคืน
            </li>
            <li>
              <strong>คืนยอดเสีย (Cashback):</strong> คำนวณจากยอดขาดทุนสุทธิหลังหักโบนัสในรอบสัปดาห์ ตัดรอบทุกวันจันทร์ เวลา 00:00 น.
            </li>
            <li>
              เงินคืนที่ได้รับสามารถนำไปเดิมพันต่อได้ทันที หรือกดถอนเป็นเงินสดได้โดยไม่มีเงื่อนไขยอดเทิร์นโอเวอร์
            </li>
          </ul>
        </div>
      </main>

      {/* 9. Footer */}
      <Footer />
    </div>
  );
}
