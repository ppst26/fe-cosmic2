"use client";

import React, { useState } from "react";
import { Coins } from "lucide-react";
import Image from "next/image";
import Link from "@/lib/i18n/navigation";
import { useAuth } from "@/app/components/auth/AuthProvider";
import { useReferralOverview } from "@/app/hooks/api/member";
import { buildReferralLink } from "@/lib/domain/referral";

export const QuickActionCards: React.FC = () => {
  const { isAuthenticated: isLoggedIn } = useAuth();
  const overview = useReferralOverview();
  const [copied, setCopied] = useState(false);

  // Dynamic referral link based on login status
  const referralLink = overview.data ? buildReferralLink(overview.data.refCode) : "";

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-3 lg:gap-4">
      {/* Card 1: Promotions Shortcut (Thrill Borderless + Solid Style) */}
      <Link
        href="/promotions"
        className="md:col-span-3 group relative rounded-3xl border-0 bg-[var(--bg-surface)] p-4 sm:p-5 overflow-hidden cursor-pointer transition-all duration-300 transform hover:-translate-y-1 hover:scale-[1.01] shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)] hover:shadow-[0_14px_30px_-4px_rgba(0,0,0,0.65)] hover:bg-[var(--bg-surface-2)] flex flex-col justify-between min-h-[140px] no-underline"
      >
        {/* Background Ambient Glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full filter blur-xl group-hover:bg-purple-500/20 transition-all pointer-events-none" />

        <div className="relative z-10 flex items-center justify-between">
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[var(--bg-surface-2)] text-zinc-400">
            HOT PROMO
          </span>
          <div className="relative w-9 h-9 sm:w-10 sm:h-10 shrink-0 group-hover:scale-110 transition-transform">
            <Image
              src="/menu-icon/promotion.avif"
              alt="โปรโมชั่น"
              fill
              className="object-contain"
            />
          </div>
        </div>

        <div className="relative z-10 mt-4 text-center">
          <h3 className="text-lg font-extrabold text-white transition-all">
            ดูโปรโมชั่น
          </h3>
          <p className="text-[11px] text-zinc-400 font-medium mt-0.5">
            โบนัสจัดเต็มทุกยอดฝาก
          </p>
        </div>
      </Link>

      {/* Card 2: Events / Activities Shortcut (Thrill Borderless + Solid Style) */}
      <Link
        href="/event"
        className="md:col-span-3 group relative rounded-3xl border-0 bg-[var(--bg-surface)] p-4 sm:p-5 overflow-hidden cursor-pointer transition-all duration-300 transform hover:-translate-y-1 hover:scale-[1.01] shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)] hover:shadow-[0_14px_30px_-4px_rgba(0,0,0,0.65)] hover:bg-[var(--bg-surface-2)] flex flex-col justify-between min-h-[140px] no-underline"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full filter blur-xl group-hover:bg-purple-500/20 transition-all pointer-events-none" />

        <div className="relative z-10 flex items-center justify-between">
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[var(--bg-surface-2)] text-zinc-400">
            QUEST & REWARD
          </span>
          <div className="relative w-9 h-9 sm:w-10 sm:h-10 shrink-0 group-hover:scale-110 transition-transform">
            <Image
              src="/menu-icon/event.avif"
              alt="กิจกรรม"
              fill
              className="object-contain"
            />
          </div>
        </div>

        <div className="relative z-10 mt-4 text-center">
          <h3 className="text-lg font-extrabold text-white transition-all">
            ดูกิจกรรม
          </h3>
          <p className="text-[11px] text-zinc-400 font-medium mt-0.5">
            ภารกิจสะสมแต้มแลกทอง
          </p>
        </div>
      </Link>

      {/* Card 3: Referral / Affiliate Card (Thrill Solid Surface) */}
      <div className="md:col-span-6 relative rounded-3xl border-0 surface p-4 lg:p-5 flex items-center justify-between overflow-hidden shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)]">
        {/* Background Purple Ambient Glow */}
        <div className="absolute -right-6 -bottom-6 w-36 h-36 bg-purple-600/10 rounded-full filter blur-xl pointer-events-none" />

        <div className="relative z-10 flex-1 pr-3">
          <div className="flex items-center gap-2">
            <div className="relative w-6 h-6 shrink-0">
              <Image
                src="/menu-icon/referral.avif"
                alt="แนะนำเพื่อน"
                fill
                className="object-contain"
              />
            </div>
            <Link
              href="/referral"
              className="text-base sm:text-lg font-extrabold text-white hover:text-zinc-400 transition-colors no-underline flex items-center gap-1.5"
            >
              <span>ชวนเพื่อนรับรายได้</span>
              <span className="text-xs text-zinc-500 font-bold">➔</span>
            </Link>
            {isLoggedIn && (
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[var(--bg-surface-2)] text-zinc-400">
                สมาชิก VIP
              </span>
            )}
          </div>

          <p className="text-xs text-zinc-400 font-medium mt-1 mb-2.5">
            {isLoggedIn && overview.data ? (
              <span className="text-zinc-400 font-semibold">
                ชวนเพื่อนแล้ว {overview.data.stats.friendsCount} คน • ค่าคอมสะสม ฿{overview.data.stats.totalEarningsThb.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </span>
            ) : (
              "ยิ่งแชร์มาก ยิ่งได้มาก เพียงชวนเพื่อนผ่านลิงก์"
            )}
          </p>

          {/* Copy Link Input Container (Thrill Recessed Well) */}
          <div className="flex h-10 items-center rounded-lg border-0 bg-[var(--bg-app)] px-3 max-w-sm">
            <input
              type="text"
              readOnly
              value={referralLink}
              className="w-full bg-transparent text-xs text-zinc-300 outline-none select-all"
            />
            <button
              onClick={handleCopy}
              className="ml-2 text-xs font-bold text-zinc-500 hover:text-zinc-400 transition-colors flex items-center gap-1 cursor-pointer flex-shrink-0"
            >
              {copied ? "คัดลอกแล้ว!" : "คัดลอก"}
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* 3D Gold Mascot Graphic */}
        <div className="relative z-10 flex-shrink-0 text-5xl sm:text-6xl filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.7)] animate-float">
          <Coins className="h-14 w-14 sm:h-16 sm:w-16 text-zinc-400" strokeWidth={1.5} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
};
