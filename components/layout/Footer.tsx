"use client";

import React from "react";
import Link from "next/link";

export const Footer: React.FC = () => {
  const banks = [
    { name: "KBANK", color: "bg-emerald-600" },
    { name: "SCB", color: "bg-purple-700" },
    { name: "BBL", color: "bg-blue-800" },
    { name: "KTB", color: "bg-sky-500" },
    { name: "TTB", color: "bg-blue-600" },
    { name: "TrueMoney", color: "bg-orange-500" },
  ];

  const licenses = [
    "PAGCOR LICENSE",
    "BMM TESTLABS",
    "MALTA GAMING AUTHORITY",
    "CURACAO eGAMING",
    "eCOGRA CERTIFIED",
    "18+ RESPONSIBLE GAMING",
  ];

  return (
    <footer className="w-full bg-[#0b0b0b] border-t border-white/[0.04] pt-12 pb-16 text-zinc-400 text-xs">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-6">
        {/* Brand & Description Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/[0.06]">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#f9c93c] p-0 flex items-center justify-center font-black text-[#26262a]">
                XG
              </div>
              <span className="text-xl font-black text-white tracking-wider">
                XGAMBET <span className="text-purple-400">PRO</span>
              </span>
            </div>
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
              <li><a href="#slot" className="hover:text-purple-300">สล็อตออนไลน์</a></li>
              <li><a href="#casino" className="hover:text-purple-300">คาสิโนสด</a></li>
              <li><a href="#sport" className="hover:text-purple-300">เดิมพันกีฬา</a></li>
              <li><Link href="/lottery" className="hover:text-purple-300">หวยออนไลน์</Link></li>
              <li><a href="#fish" className="hover:text-purple-300">เกมยิงปลา</a></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-2">
            <h4 className="text-sm font-bold text-white tracking-wide">
              บริการช่วยเหลือ
            </h4>
            <ul className="space-y-1.5">
              <li><a href="#rules" className="hover:text-purple-300">กฎและกติกา</a></li>
              <li><a href="#privacy" className="hover:text-purple-300">นโยบายความเป็นส่วนตัว</a></li>
              <li><a href="#faq" className="hover:text-purple-300">คำถามที่พบบ่อย</a></li>
              <li><a href="#contact" className="hover:text-purple-300">ติดต่อแอดมิน 24 ชม.</a></li>
            </ul>
          </div>

          {/* Supported Banks */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white tracking-wide">
              ระบบธนาคารที่รองรับ
            </h4>
            <div className="flex flex-wrap gap-2">
              {banks.map((b) => (
                <div
                  key={b.name}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#161616] border-0 text-[11px] font-semibold text-zinc-300"
                >
                  <span className={`w-2 h-2 rounded-full ${b.color}`} />
                  <span>{b.name}</span>
                </div>
              ))}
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
              className="px-3 py-1.5 rounded-full bg-[#161616] border-0 text-[10px] font-bold text-zinc-400 tracking-wider"
            >
              🔒 {lic}
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="pt-6 text-center text-zinc-500 text-[11px]">
          <p>© 2026 XGAMBET / LEGEND PRO. All rights reserved. Powered by CTMX Platform.</p>
        </div>
      </div>
    </footer>
  );
};
