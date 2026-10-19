"use client";

import { useInFeatureChrome } from "./FeatureChromeContext";
import React from "react";
import Image from "next/image";
import { Lock } from "lucide-react";
import Link from "@/lib/i18n/navigation";
import { CosmicLogoLink } from "@/components/brand/CosmicLogo";

/** โลโก้ทุกไฟล์ใน public/assets/bank-logo (ไม่ใช้รายการซ้ำ CIMBT (1)) */
const BANK_LOGO_FILES = [
  "BAAC.webp",
  "BAY.webp",
  "BBL.webp",
  "CIMBT.webp",
  "GHB.webp",
  "GSB.webp",
  "KBANK.webp",
  "KKP.webp",
  "KTB.webp",
  "LHFG.webp",
  "SCB.webp",
  "TCD.webp",
  "TISCO.webp",
  "TMN.webp",
  "TTB.webp",
  "UOBT.webp",
] as const;

const FooterImpl: React.FC = () => {

  const licenses = [
    "PAGCOR LICENSE",
    "BMM TESTLABS",
    "MALTA GAMING AUTHORITY",
    "CURACAO eGAMING",
    "eCOGRA CERTIFIED",
    "18+ RESPONSIBLE GAMING",
  ];

  return (
    <footer className="site-footer theme-brand-surface theme-footer-brand w-full border-t border-white/[0.04] bg-[var(--bg-app)] pt-12 pb-0 text-xs text-zinc-400 lg:pb-8">
      <div className="max-w-[var(--lobby-content-max)] mx-auto px-4 lg:px-6">
        {/* Brand & Description Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/[0.06]">
          <div className="md:col-span-5 space-y-3">
            <CosmicLogoLink size="lg" />
            <p className="text-zinc-400 leading-relaxed max-w-md">
              ศูนย์รวมความบันเทิงเกมออนไลน์ชั้นนำระดับเอเชีย เว็บตรงมาตรฐานสากล
              บริการเกมสล็อต คาสิโนสด กีฬา หวย และอาร์เคดครบวงจร
              ระบบฝาก-ถอนอัตโนมัติ รวดเร็ว มั่นคง และปลอดภัยสูงสุด 24 ชั่วโมง
            </p>
          </div>

          <div className="md:col-span-2 space-y-2">
            <h4 className="text-sm font-bold text-white tracking-wide">
              หมวดหมู่เกม
            </h4>
            <ul className="space-y-1.5">
              <li><a href="#slot" className="hover:text-zinc-300">สล็อตออนไลน์</a></li>
              <li><a href="#casino" className="hover:text-zinc-300">คาสิโนสด</a></li>
              <li><a href="#sport" className="hover:text-zinc-300">เดิมพันกีฬา</a></li>
              <li><Link href="/lottery" className="hover:text-zinc-300">หวยออนไลน์</Link></li>
              <li><a href="#fish" className="hover:text-zinc-300">เกมยิงปลา</a></li>
            </ul>
          </div>

          {/* Supported Banks */}
          <div className="md:col-span-5 space-y-3">
            <h4 className="text-sm font-bold text-white tracking-wide">
              ระบบธนาคารที่รองรับ
            </h4>
            <div className="flex flex-wrap gap-2.5 sm:gap-3">
              {BANK_LOGO_FILES.map((file) => {
                const code = file.replace(/\.webp$/i, "");
                return (
                  <div
                    key={file}
                    className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full sm:h-10 sm:w-10"
                    title={code}
                  >
                    <Image
                      src={`/assets/bank-logo/${encodeURI(file)}`}
                      alt={code}
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
                );
              })}
            </div>
            <p className="text-[11px] text-zinc-500">
              รองรับระบบ Auto Banking และ TrueMoney Wallet รวดเร็วใน 3 วินาที
            </p>
          </div>
        </div>

        {/* License & Certification Badges */}
        <div className="py-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 border-b border-white/[0.04]">
          {licenses.map((lic) => (
            <div
              key={lic}
              className="px-3 py-1.5 rounded-full bg-[var(--bg-surface)] border-0 text-[10px] font-bold text-zinc-400 tracking-wider"
            >
              <Lock className="mr-1 inline-block h-3 w-3 align-[-2px]" aria-hidden="true" />
              {lic}
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="pt-4 text-center text-zinc-500 text-[11px] md:pt-6">
          <p>© 2026 CMB Neptune. All rights reserved. Powered by CTMX Platform.</p>
        </div>
      </div>
    </footer>
  );
};

/** อยู่ใน FeatureChromeShell แล้ว = shell วาด Footer ให้ครั้งเดียว · ไม่วาดซ้ำจากหน้า */
export const Footer: React.FC = () => (useInFeatureChrome() ? null : <FooterImpl />);
