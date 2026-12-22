"use client";

import React, { useState } from "react";
import Image from "next/image";
import { HubNavLink } from "@/app/components/hub/HubNavLink";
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
    <div className="m-stagger w-full grid grid-cols-1 md:grid-cols-12 gap-3 lg:gap-4">
      {/* Card 1: Promotions Shortcut (Thrill Borderless + Solid Style) */}
      <HubNavLink
        href="/promotions"
        className="md:col-span-3 group relative rounded-md border-0 bg-[var(--bg-surface)] p-4 sm:p-5 cursor-pointer transition-colors duration-300 hover:bg-[var(--bg-surface-2)] flex flex-col justify-end min-h-[140px] mt-10 md:mt-12 no-underline"
      >
        {/* Background Ambient Glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full filter blur-xl group-hover:bg-purple-500/20 transition-all pointer-events-none" />

        <div className="pointer-events-none absolute left-1/2 -top-9 z-10 -translate-x-1/2 sm:-top-11">
          <div className="relative h-28 w-28 shrink-0 transition-transform duration-300 group-hover:scale-105 sm:h-32 sm:w-32">
            <Image
              src="/menu-icon/promotion.webp"
              alt="โปรโมชั่น"
              fill
              className="object-contain"
            />
          </div>
        </div>

        <div className="relative z-10 mt-12 text-center sm:mt-14">
          <h3 className="text-lg font-extrabold text-white transition-all">
            ดูโปรโมชั่น
          </h3>
          <p className="text-[11px] text-zinc-400 font-medium mt-0.5">
            โบนัสจัดเต็มทุกยอดฝาก
          </p>
        </div>
      </HubNavLink>

      {/* Card 2: Events / Activities Shortcut (Thrill Borderless + Solid Style) */}
      <HubNavLink
        href="/event"
        className="md:col-span-3 group relative rounded-md border-0 bg-[var(--bg-surface)] p-4 sm:p-5 cursor-pointer transition-colors duration-300 hover:bg-[var(--bg-surface-2)] flex flex-col justify-end min-h-[140px] mt-10 md:mt-12 no-underline"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full filter blur-xl group-hover:bg-purple-500/20 transition-all pointer-events-none" />

        <div className="pointer-events-none absolute left-1/2 -top-9 z-10 -translate-x-1/2 sm:-top-11">
          <div className="relative h-28 w-28 shrink-0 transition-transform duration-300 group-hover:scale-105 sm:h-32 sm:w-32">
            <Image
              src="/menu-icon/event.webp"
              alt="กิจกรรม"
              fill
              className="object-contain"
            />
          </div>
        </div>

        <div className="relative z-10 mt-12 text-center sm:mt-14">
          <h3 className="text-lg font-extrabold text-white transition-all">
            ดูกิจกรรม
          </h3>
          <p className="text-[11px] text-zinc-400 font-medium mt-0.5">
            ภารกิจสะสมแต้มแลกทอง
          </p>
        </div>
      </HubNavLink>

      {/* Card 3: Referral / Affiliate Card (Thrill Solid Surface) */}
      <div className="md:col-span-6 relative mt-10 md:mt-12 rounded-md border-0 surface p-4 lg:p-5 flex items-center justify-between !overflow-visible">
        {/* Background Purple Ambient Glow */}
        <div className="absolute -right-6 -bottom-6 w-36 h-36 bg-purple-600/10 rounded-full filter blur-xl pointer-events-none" />

        <div className="relative z-10 flex-1 pr-32 sm:pr-44">
          <div className="flex items-center gap-2">
            <div className="relative w-6 h-6 shrink-0">
              <Image
                src="/menu-icon/refferal.webp"
                alt="แนะนำเพื่อน"
                fill
                className="object-contain"
              />
            </div>
            <HubNavLink
              href="/referral"
              className="text-base sm:text-lg font-extrabold text-white hover:text-zinc-400 transition-colors no-underline flex items-center gap-1.5"
            >
              <span>ชวนเพื่อนรับรายได้</span>
              <span className="text-xs text-zinc-500 font-bold">➔</span>
            </HubNavLink>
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

          {/* Copy Link Input Container */}
          <div className="referral-link-well">
            <input
              type="text"
              readOnly
              value={referralLink}
              placeholder={
                isLoggedIn && overview.data
                  ? undefined
                  : "เข้าสู่ระบบเพื่อดูลิงก์แนะนำเพื่อน"
              }
              className="referral-link-well__input select-all"
            />
            <button
              type="button"
              onClick={handleCopy}
              disabled={!referralLink}
              className="referral-link-well__action disabled:opacity-40 disabled:cursor-not-allowed"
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

        {/* รูป 3D ลอยล้นขอบบนของการ์ด (ไม่ถูกครอบ) */}
        <div className="pointer-events-none absolute -top-9 right-3 z-10 h-32 w-32 animate-float sm:-top-11 sm:right-6 sm:h-40 sm:w-40">
          <Image src={"/menu-icon/refferal.webp"} alt="" fill sizes="160px" className="object-contain" />
        </div>
      </div>
    </div>
  );
};
