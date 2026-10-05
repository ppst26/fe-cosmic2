"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { HeaderBar, Footer } from "@/components/layout";
import { useAuthUI } from "@/context/AuthUIContext";
import { useDeposit } from "@/context/DepositContext";
import { useToast } from "@/context/ToastContext";
import {
  Sparkles,
  Trophy,
  Calendar,
  Clock,
  CheckCircle2,
  X,
  AlertCircle,
  ChevronRight,
  Flame,
} from "lucide-react";

export interface ActivityItem {
  id: string;
  title: string;
  image: string;
  fallbackGradient: string;
  fallbackIcon: string;
  isOpen: boolean;
  dateRange?: string;
  rewardText?: string;
  badge?: string;
  description: string;
  conditions: string[];
}

const ACTIVITIES: ActivityItem[] = [
  {
    id: "wheel",
    title: "ภารกิจ",
    image: "/assets/activities/activity-wheel.png",
    fallbackGradient: "from-amber-600 via-rose-700 to-purple-900",
    fallbackIcon: "🎡",
    isOpen: true,
    badge: "ภารกิจพิเศษ",
    rewardText: "ลุ้นรางวัลกว่า 1,000,000 บาท",
    description: "สะสมแต้มภารกิจรายวัน หมุนวงล้อพารวย ลุ้นรับทองคำ รถยนต์ และเครดิตฟรีไม่อั้น",
    conditions: [
      "เข้าสู่ระบบและมียอดฝากสะสม 300 บาทขึ้นไปต่อวัน",
      "รับสิทธิ์หมุนวงล้อฟรี 1 ครั้งต่อวัน",
      "เครดิตและรางวัลทองคำจัดส่งภายใน 24 ชม.",
    ],
  },
  {
    id: "turnover",
    title: "ทำยอด Turn รับรางวัลจุใจ",
    image: "/assets/activities/activity-turnover.png",
    fallbackGradient: "from-red-600 via-pink-700 to-purple-950",
    fallbackIcon: "⚡",
    isOpen: true,
    badge: "ยอดนิยม",
    rewardText: "รับคุ้ม 39,000 บาท/วัน",
    description: "ฟีเจอร์ใหม่สุดปัง คืนให้แบบไม่ต้องลุ้น รับโบนัสสูงสุด 39,000 บาทต่อวันเมื่อทำยอดเทิร์นครบตามกำหนด",
    conditions: [
      "นับยอดเทิร์นโอเวอร์รวมในหมวดหมู่เกมสล็อตและคาสิโนสด",
      "ระบบจะคำนวณและตัดรอบทุกวัน เวลา 23:59 น.",
      "ไม่ต้องทำเทิร์นซ้ำ สามารถถอนเป็นเงินสดได้ทันที",
    ],
  },
  {
    id: "football",
    title: "ทายผลบอล",
    image: "/assets/activities/activity-football.png",
    fallbackGradient: "from-zinc-700 via-zinc-800 to-zinc-900",
    fallbackIcon: "⚽",
    isOpen: false,
    dateRange: "2026-09-08 ~ 2026-09-12",
    rewardText: "ลุ้นรางวัล 10,000 บาท",
    description: "ร่วมทายผลฟุตบอลพรีเมียร์ลีกคู่บิ๊กแมตช์ ประจำสัปดาห์ ลุ้นรับเครดิตฟรี 10,000 บาท",
    conditions: [
      "เปิดรับทายผลเฉพาะสมาชิกที่มียอดฝากภายในสัปดาห์",
      "1 สิทธิ์ต่อ 1 ยูสเซอร์",
      "ประกาศผลและแจกรางวัลหลังจบการแข่งขัน 2 ชม.",
    ],
  },
  {
    id: "lottery",
    title: "ทายผลหวย",
    image: "/assets/activities/activity-lottery.png",
    fallbackGradient: "from-purple-800 via-indigo-900 to-zinc-950",
    fallbackIcon: "🎱",
    isOpen: true,
    dateRange: "2026-10-01",
    rewardText: "ลุ้นรางวัลกว่า 11,000 บาท",
    description: "กิจกรรมทายผลหวยรัฐบาลไทย งวดประจำวันที่ 1 ตุลาคม 2569 ทายถูกรับเครดิตฟรีทันที",
    conditions: [
      "ทายผลเลขท้าย 2 ตัว หรือ 3 ตัวตรง",
      "ปิดรับทายผลเวลา 14:30 น. ของวันหวยออก",
      "ผู้โชคดีจะได้รับเครดิตเข้ากระเป๋าอัตโนมัติ",
    ],
  },
  {
    id: "boxing",
    title: "ทายมวย",
    image: "/assets/activities/activity-boxing.png",
    fallbackGradient: "from-zinc-700 via-zinc-800 to-zinc-900",
    fallbackIcon: "🥊",
    isOpen: false,
    dateRange: "2026-09-08 ~ 2026-09-11",
    rewardText: "ลุ้นรับรางวัล 9,000 บาท",
    description: "ศึกมวยชิงแชมป์โลกรอบชิงชนะเลิศ ร่วมทายผลมวยลุ้นรับเงินรางวัลรวมกว่า 9,000 บาท",
    conditions: [
      "สมาชิกต้องมียอดเล่นสะสมในระบบ",
      "สามารถเลือกทายผลได้ทั้งฝ่ายแดงหรือฝ่ายน้ำเงิน",
      "ปิดรับทายผลก่อนเริ่มการแข่งขัน 30 นาที",
    ],
  },
];

export default function ActivitiesPage() {
  const { openLogin, openRegister } = useAuthUI();
  const { openDeposit, openWithdraw } = useDeposit();
  const { showToast } = useToast();
  const [selectedActivity, setSelectedActivity] = useState<ActivityItem | null>(null);
  const [activeTab, setActiveTab] = useState<"all" | "open" | "upcoming">("all");
  const [joinedIds, setJoinedIds] = useState<string[]>([]);

  const filteredActivities = ACTIVITIES.filter((item) => {
    if (activeTab === "open") return item.isOpen;
    if (activeTab === "upcoming") return !item.isOpen;
    return true;
  });

  const handleJoin = (item: ActivityItem) => {
    if (!item.isOpen) return;
    setSelectedActivity(item);
  };

  const handleConfirmJoin = () => {
    if (!selectedActivity) return;
    if (!joinedIds.includes(selectedActivity.id)) {
      setJoinedIds([...joinedIds, selectedActivity.id]);
    }
    setSelectedActivity(null);
    showToast("เข้าร่วมกิจกรรมสำเร็จแล้ว! ตรวจสอบสิทธิ์ในหน้าโปรไฟล์", "success");
  };

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white flex flex-col selection:bg-purple-500 selection:text-[#26262a]">
      {/* 1. Global Header Bar */}
      <HeaderBar
        onOpenLogin={openLogin}
        onOpenRegister={openRegister}
        onOpenDeposit={openDeposit}
        onOpenWithdraw={openWithdraw}
      />

      <main className="flex-1 w-full max-w-4xl mx-auto px-3.5 sm:px-5 py-3 sm:py-5">
        {/* 2. Breadcrumbs Bar */}
        <Breadcrumb
          items={[
            { label: "หน้าแรก", href: "/" },
            { label: "กิจกรรม" },
          ]}
          shareTitle="กิจกรรมพิเศษ & ภารกิจ - XGAMBET PRO"
        />

        {/* 3. Page Header Banner / Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-2 mb-4 pb-3 border-b border-white/[0.06]">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black text-white tracking-wide flex items-center gap-2">
                <span>กิจกรรม</span>
                <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-purple-400 text-[#26262a] text-[11px] font-extrabold">
                {ACTIVITIES.length} กิจกรรม
              </span>
            </div>
            <p className="text-xs sm:text-[13px] text-zinc-400 mt-1">
              ร่วมสนุกกับภารกิจรายวัน ทายผลการแข่งขัน และลุ้นรับของรางวัลมากมาย
            </p>
          </div>

          {/* Filter Segmented Control */}
          <div className="inline-flex p-1 rounded-xl bg-[#161616] border-0 shrink-0 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border-0 ${
                activeTab === "all"
                  ? "bg-purple-600 text-[#26262a] shadow-sm"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              ทั้งหมด
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("open")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border-0 ${
                activeTab === "open"
                  ? "bg-purple-600 text-[#26262a] shadow-sm"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              เปิดให้เข้าร่วม
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("upcoming")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border-0 ${
                activeTab === "upcoming"
                  ? "bg-purple-600 text-[#26262a] shadow-sm"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              เร็วๆ นี้
            </button>
          </div>
        </div>

        {/* 4. Activity Cards List (ตรงตามภาพต้นแบบ 100%) */}
        <div className="space-y-3.5 sm:space-y-4">
          {filteredActivities.map((item) => {
            const hasJoined = joinedIds.includes(item.id);

            return (
              <div
                key={item.id}
                className="group rounded-[20px] bg-[#161616] p-3 sm:p-4 border-0 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)] hover:bg-[#191919] transition-all flex items-center gap-3.5 sm:gap-5"
              >
                {/* A. Left Side: Banner Graphic with Overlay */}
                <div className="relative w-[130px] sm:w-[150px] aspect-square rounded-2xl overflow-hidden shrink-0 bg-[#0d0d0d]">
                  {/* Real Cropped Image */}
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className={`object-cover transition-transform duration-300 group-hover:scale-105 ${
                      !item.isOpen ? "grayscale opacity-50 brightness-75" : ""
                    }`}
                    onError={(e) => {
                      // Fallback gradient if image not found
                      e.currentTarget.style.display = "none";
                    }}
                  />

                  {/* Red Pill Overlay for Disabled Items */}
                  {!item.isOpen && (
                    <div className="absolute inset-0 flex items-center justify-center p-2 z-10 pointer-events-none">
                      <span className="px-2.5 py-1 rounded-full bg-gradient-to-r from-red-600 to-rose-700 text-white font-extrabold text-[10px] sm:text-xs shadow-[0_4px_12px_rgba(220,38,38,0.5)] text-center whitespace-nowrap">
                        ยังไม่เปิดให้ทายผล
                      </span>
                    </div>
                  )}
                </div>

                {/* B. Right Side: Title, Date, and Action Button */}
                <div className="flex-1 flex flex-col justify-between py-0.5 min-w-0">
                  <div>
                    {/* Title */}
                    <h2 className="text-white font-black text-base sm:text-lg lg:text-xl leading-tight line-clamp-1 group-hover:text-purple-300 transition-colors">
                      {item.title}
                    </h2>

                    {/* Date Range if Available */}
                    {item.dateRange && (
                      <p className="text-xs sm:text-[13.5px] text-zinc-400 font-mono font-medium mt-1.5 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                        <span>{item.dateRange}</span>
                      </p>
                    )}

                    {/* Reward description tag */}
                    {item.rewardText && (
                      <p className="text-[11px] sm:text-xs text-purple-300 font-semibold mt-1 truncate">
                        {item.rewardText}
                      </p>
                    )}
                  </div>

                  {/* Action Button: เข้าร่วม (Electric Vivid Purple when Active / Gray when Inactive) */}
                  <div className="mt-3.5">
                    {item.isOpen ? (
                      <button
                        type="button"
                        onClick={() => handleJoin(item)}
                        className={`h-9 sm:h-10 px-5 sm:px-6 rounded-xl font-extrabold text-xs sm:text-sm active:scale-95 transition-all cursor-pointer border-0 flex items-center justify-center gap-1.5 ${
                          hasJoined
                            ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                            : "button-dark-purple"
                        }`}
                      >
                        {hasJoined ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-white" />
                            <span>เข้าร่วมแล้ว</span>
                          </>
                        ) : (
                          <span>เข้าร่วม</span>
                        )}
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="h-9 sm:h-10 px-5 sm:px-6 rounded-xl bg-[#383838] text-zinc-400 font-extrabold text-xs sm:text-sm cursor-not-allowed border-0 flex items-center justify-center opacity-80"
                      >
                        เข้าร่วม
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* 5. Activity Detail Modal */}
      {selectedActivity && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-[3px] animate-fade-in">
          <div className="relative w-full max-w-md rounded-[24px] bg-[#161616] border-0 p-5 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.85)] text-white">
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedActivity(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#1e1e1e] hover:bg-[#272727] text-zinc-300 hover:text-white flex items-center justify-center border-0 cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-3 pb-3.5 border-b border-white/[0.08]">
              <div className="w-12 h-12 rounded-xl overflow-hidden relative shrink-0 bg-[#0d0d0d]">
                <Image
                  src={selectedActivity.image}
                  alt={selectedActivity.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 pr-6">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-400 text-[#26262a]">
                  {selectedActivity.badge || "กิจกรรมพิเศษ"}
                </span>
                <h3 className="text-base sm:text-lg font-black text-white mt-1 truncate">
                  {selectedActivity.title}
                </h3>
              </div>
            </div>

            {/* Modal Body */}
            <div className="py-4 space-y-3.5 text-xs sm:text-[13px]">
              <div>
                <p className="text-zinc-300 leading-relaxed font-medium">
                  {selectedActivity.description}
                </p>
                {selectedActivity.rewardText && (
                  <div className="mt-2 p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-300 font-bold flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-purple-400 shrink-0" />
                    <span>{selectedActivity.rewardText}</span>
                  </div>
                )}
              </div>

              {/* Conditions List */}
              <div className="space-y-1.5 pt-2">
                <span className="text-zinc-400 font-bold text-xs uppercase tracking-wider">
                  กติกาและเงื่อนไข
                </span>
                <ul className="space-y-1.5 text-zinc-300 text-xs">
                  {selectedActivity.conditions.map((cond, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 shrink-0" />
                      <span>{cond}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modal Action Buttons */}
            <div className="pt-2 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedActivity(null)}
                className="flex-1 h-11 rounded-xl bg-[#1e1e1e] hover:bg-[#252525] text-zinc-300 font-extrabold text-sm border-0 cursor-pointer transition-colors"
              >
                ปิด
              </button>
              <button
                type="button"
                onClick={handleConfirmJoin}
                className="flex-1 h-11 rounded-xl button-dark-purple font-extrabold text-sm border-0 cursor-pointer active:scale-95 transition-transform"
              >
                ยืนยันเข้าร่วม
              </button>
            </div>
          </div>
        </div>
      )}


      <Footer />
    </div>
  );
}
