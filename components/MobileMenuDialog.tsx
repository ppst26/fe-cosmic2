"use client";

import { usePresence } from "@/lib/usePresence";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  X,
  ChevronRight,
  Sparkles,
  Trophy,
  Coins,
  Users,
  Ticket,
  Video,
  Gift,
  Megaphone,
  Package,
  ClipboardList,
  Bell,
  PlaySquare,
  FileQuestion,
  ThumbsUp,
  Globe,
  LogOut,
  User as UserIcon,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export interface MobileMenuDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenLogin?: () => void;
  onOpenRegister?: () => void;
  onOpenDeposit?: () => void;
  onOpenWithdraw?: () => void;
  onOpenCoupon?: () => void;
}

export function MobileMenuDialog({
  isOpen,
  onClose,
  onOpenLogin,
  onOpenRegister,
  onOpenDeposit,
  onOpenWithdraw,
  onOpenCoupon,
}: MobileMenuDialogProps) {
  const router = useRouter();
  const { user, isLoggedIn, logout } = useAuth();
  const [selectedLang, setSelectedLang] = useState<"TH" | "EN">("TH");

  const presence = usePresence(isOpen);
  if (!presence.render) return null;

  // 1. เมนูแนวยาว (Card 1: 5 รายการ)
  const verticalListItems = [
    {
      id: "vip",
      title: "ระดับสมาชิก VIP",
      icon: "/menu-icon/diamond.avif",
      emoji: "👑",
      tag: "VIP",
      href: "/rank",
      action: () => {
        onClose();
        router.push("/rank");
      },
    },
    {
      id: "commission",
      title: "รายได้คอมมิชชั่น",
      icon: "/menu-icon/cashback.avif",
      emoji: "🪙",
      tag: "0.8%",
      href: "/commission",
      action: () => {
        onClose();
        router.push("/commission");
      },
    },
    {
      id: "referral",
      title: "แนะนำเพื่อน",
      icon: "/menu-icon/referral.avif",
      emoji: "👥",
      tag: "รับ 10%",
      href: "/referral",
      action: () => {
        onClose();
        router.push("/referral");
      },
    },
    {
      id: "coupon",
      title: "คูปอง",
      icon: "/menu-icon/ticket.avif",
      emoji: "🎫",
      tag: "โค้ดฟรี",
      action: () => {
        onClose();
        if (onOpenCoupon) {
          onOpenCoupon();
        } else {
          alert("เปิดหน้ากรอกโค้ดและรับคูปอง");
        }
      },
    },
    {
      id: "shop",
      title: "ร้านค้าเพชร",
      icon: "/menu-icon/diamond.avif",
      emoji: "💎",
      tag: "HOT",
      href: "/shop",
      action: () => {
        onClose();
        router.push("/shop");
      },
    },
  ];

  // 2. เมนูแบบกริด 3x3 (Card 2: 9 รายการ)
  const gridMenuItems = [
    {
      id: "promo",
      label: "โปรโมชั่น",
      icon: "/menu-icon/promotion.avif",
      emoji: "🎁",
      href: "/promotions",
      action: () => {
        onClose();
        router.push("/promotions");
      },
    },
    {
      id: "news",
      label: "ข่าวสาร",
      emoji: "📢",
      action: () => alert("เปิดหน้าข่าวสารและประกาศจากระบบ"),
    },
    {
      id: "activities",
      label: "กิจกรรม",
      icon: "/menu-icon/event.avif",
      emoji: "📦",
      href: "/activities",
      action: () => {
        onClose();
        router.push("/activities");
      },
    },
    {
      id: "history",
      label: "ประวัติ",
      icon: "/menu-icon/transactions.avif",
      emoji: "📋",
      href: "/transactions",
      action: () => {
        onClose();
        router.push("/transactions");
      },
    },
    {
      id: "notifications",
      label: "แจ้งเตือน",
      emoji: "🔔",
      action: () => alert("คุณไม่มีการแจ้งเตือนใหม่ในขณะนี้"),
    },
    {
      id: "checkin",
      label: "เช็คอิน",
      icon: "/menu-icon/checkin.avif",
      emoji: "📅",
      href: "/check-in",
      action: () => {
        onClose();
        router.push("/check-in");
      },
    },
    {
      id: "guide",
      label: "แนะนำการใช้งาน",
      emoji: "📄",
      action: () => alert("เปิดคู่มือการใช้งานและคำถามที่พบบ่อย (FAQ)"),
    },
    {
      id: "wheel",
      label: "วงล้อ",
      emoji: "🎡",
      href: "/wheel",
      action: () => {
        onClose();
        router.push("/wheel");
      },
    },
    {
      id: "lang",
      label: "เปลี่ยนภาษา",
      emoji: selectedLang === "TH" ? "🇹🇭" : "🇬🇧",
      action: () => {
        const next = selectedLang === "TH" ? "EN" : "TH";
        setSelectedLang(next);
        alert(`เปลี่ยนภาษาเป็น ${next === "TH" ? "ภาษาไทย" : "English"}`);
      },
    },
  ];

  return (
    <div data-presence={presence.state} className="fixed inset-0 z-[100] flex justify-end select-none m-fade">
      {/* 1. Backdrop Overlay */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-[3px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* 2. Slideover Panel (Dark Purple & Black Theme) */}
      <div className="m-slide-in-right relative z-[101] w-full max-w-[340px] sm:max-w-[380px] h-full bg-[#0c0c0c] text-white flex flex-col p-4 sm:p-5 shadow-[-12px_0_35px_rgba(0,0,0,0.85)] border-l border-white/[0.04] overflow-y-auto">
        {/* Top Header: Brand Logo & Close Button */}
        <div className="flex items-center justify-between pb-3.5 mb-2 border-b border-white/[0.04]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#f9c93c] flex items-center justify-center font-black text-[#26262a] text-xs shadow-none">
              XG
            </div>
            <span className="text-xl font-black text-white tracking-wider">
              XGAMBET <span className="text-purple-400">PRO</span>
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดเมนู"
            className="w-8 h-8 rounded-full bg-[#161616] hover:bg-[#1e1e1e] text-zinc-300 hover:text-white flex items-center justify-center transition-all cursor-pointer border-0 active:scale-95"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Member Status Pill if Logged In */}
        {isLoggedIn && (
          <div className="flex items-center justify-between p-3 rounded-full bg-[#161616] mb-3 border-0">
            <div
              onClick={() => {
                onClose();
                router.push("/profile");
              }}
              className="flex items-center gap-2.5 cursor-pointer hover:opacity-85 transition-opacity"
            >
              <div className="w-8 h-8 rounded-full bg-[#f9c93c] flex items-center justify-center text-xs font-bold text-[#26262a]">
                <UserIcon className="w-4 h-4 text-[#26262a]" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-xs font-bold text-white leading-tight">
                  {user?.displayName || "Test User"}
                </span>
                <span className="text-[10px] text-zinc-400 font-mono">
                  ฿{(user?.points ?? 1580).toFixed(2)}
                </span>
              </div>
            </div>
            <button
              onClick={async () => {
                onClose();
                await logout();
              }}
              className="text-[11px] font-bold text-rose-400 hover:text-rose-300 px-3 py-1 rounded-full bg-rose-500/10 border-0 cursor-pointer"
            >
              ออกจากระบบ
            </button>
          </div>
        )}

        {/* ========================================================= */}
        {/* Card 1: กล่องรายการเมนูแนวยาว (5 รายการ)                    */}
        {/* ========================================================= */}
        <div className="rounded-3xl bg-[#161616] p-1.5 sm:p-2 border-0 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)] mb-3.5 space-y-0.5">
          {verticalListItems.map((item, idx) => {
            const inner = (
              <>
                <div className="flex items-center gap-3 min-w-0">
                  {item.icon ? (
                    <div className="relative w-6 h-6 sm:w-7 sm:h-7 shrink-0 transition-transform group-hover:scale-110">
                      <Image
                        src={item.icon}
                        alt={item.title}
                        fill
                        className="object-contain"
                      />
                    </div>
                  ) : (
                    <span className="text-xl sm:text-2xl filter drop-shadow-sm group-hover:scale-110 transition-transform">
                      {item.emoji}
                    </span>
                  )}
                  <span className="text-xs sm:text-[13.5px] font-bold text-zinc-200 group-hover:text-white truncate">
                    {item.title}
                  </span>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  {item.tag && (
                    <span className="m-pop px-2 py-0.5 rounded-full bg-purple-400 text-[#26262a] text-[10px] font-extrabold" style={{ ["--i" as string]: idx + 3 }}>
                      {item.tag}
                    </span>
                  )}
                  <div className="w-6 h-6 rounded-full bg-[#1e1e1e] group-hover:bg-[#252525] text-purple-300 flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </>
            );

            if (item.href) {
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={onClose}
                  className="m-fade-up m-press w-full flex items-center justify-between px-3 py-2.5 rounded-full hover:bg-[#1e1e1e] transition-colors cursor-pointer group text-left border-0 no-underline"
                  style={{ ["--i" as string]: idx }}
                >
                  {inner}
                </Link>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={item.action}
                className="m-fade-up m-press w-full flex items-center justify-between px-3 py-2.5 rounded-full hover:bg-[#1e1e1e] transition-colors cursor-pointer group text-left border-0"
                style={{ ["--i" as string]: idx }}
              >
                {inner}
              </button>
            );
          })}
        </div>

        {/* ========================================================= */}
        {/* Card 2: กล่องเมนูแบบกริด 3x3 (9 รายการ)                    */}
        {/* ========================================================= */}
        <div className="rounded-3xl bg-[#161616] p-3 sm:p-3.5 border-0 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)] mb-4">
          <div className="grid grid-cols-3 gap-y-3.5 gap-x-1.5">
            {gridMenuItems.map((item, gIdx) => {
              const gridInner = (
                <>
                  {item.icon ? (
                    <div className="relative w-8 h-8 sm:w-9 sm:h-9 shrink-0 transition-transform group-hover:scale-110 duration-200">
                      <Image
                        src={item.icon}
                        alt={item.label}
                        fill
                        className="object-contain"
                      />
                    </div>
                  ) : (
                    <span className="text-2xl sm:text-[26px] filter drop-shadow-sm group-hover:scale-115 transition-transform duration-200">
                      {item.emoji}
                    </span>
                  )}
                  <span className="text-[11px] sm:text-[11.5px] font-bold text-zinc-300 group-hover:text-purple-300 transition-colors leading-tight line-clamp-1">
                    {item.label}
                  </span>
                </>
              );

              if (item.href) {
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={onClose}
                    className="m-pop m-press flex flex-col items-center justify-center gap-1.5 p-2 rounded-2xl hover:bg-[#1e1e1e] transition-colors cursor-pointer group border-0 text-center no-underline"
                    style={{ ["--i" as string]: gIdx + 6 }}
                  >
                    {gridInner}
                  </Link>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.action}
                  className="m-pop m-press flex flex-col items-center justify-center gap-1.5 p-2 rounded-2xl hover:bg-[#1e1e1e] transition-colors cursor-pointer group border-0 text-center"
                  style={{ ["--i" as string]: gIdx + 6 }}
                >
                  {gridInner}
                </button>
              );
            })}
          </div>
        </div>

        {/* ========================================================= */}
        {/* Section 3: ปุ่มกดด้านล่าง (2 คอลัมน์ grid-cols-2)             */}
        {/* ========================================================= */}
        <div className="mt-auto pt-2 grid grid-cols-2 gap-2 sm:gap-2.5">
          {/* ปุ่ม 1: เติมเงินด่วน / สมัครสมาชิก (Primary Button สไตล์ Electric Vivid Purple) */}
          <button
            type="button"
            onClick={() => {
              onClose();
              if (isLoggedIn) {
                onOpenDeposit?.();
              } else {
                onOpenRegister?.();
              }
            }}
            className="w-full h-12 rounded-full button-dark-purple flex items-center justify-center text-sm sm:text-[15px] font-extrabold cursor-pointer border-0 active:scale-98 transition-all px-2 whitespace-nowrap shadow-[0_4px_16px_rgba(249,201,60,0.3)]"
          >
            <span>{isLoggedIn ? "เติมเงินด่วน" : "สมัครสมาชิก"}</span>
          </button>

          {/* ปุ่ม 2: ถอนเงิน / เข้าสู่ระบบ (Secondary Button โทนสีมืดขอบนีออน) */}
          <button
            type="button"
            onClick={() => {
              onClose();
              if (isLoggedIn) {
                onOpenWithdraw?.();
              } else {
                onOpenLogin?.();
              }
            }}
            className="w-full h-12 rounded-full bg-[#161616] hover:bg-[#1e1e1e] text-purple-200 hover:text-white border border-purple-500/25 flex items-center justify-center text-sm sm:text-[15px] font-extrabold cursor-pointer active:scale-98 transition-all px-2 whitespace-nowrap shadow-[0_4px_16px_rgba(0,0,0,0.3)]"
          >
            <span>{isLoggedIn ? "ถอนเงิน" : "เข้าสู่ระบบ"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
