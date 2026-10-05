"use client";

import React from "react";

export const MarqueeTicker: React.FC = () => {
  const noticeText =
    "ยินดีต้อนรับสู่ LEGENDPRO เว็บตรง มั่นคง ปลอดภัย ฝาก-ถอน อัตโนมัติ รวดเร็วตลอด 24 ชั่วโมง • รวมโปรโมชั่นจัดเต็มทุกวัน สมัครง่าย การันตีความน่าเชื่อถือ 100% เล่นสนุก ได้เงินจริง ถอนได้ชัวร์ • ลุ้นรับแจ็คพ็อตใหญ่และกิจกรรมพิเศษทุกสัปดาห์!";

  return (
    <div className="w-full max-w-[1440px] mx-auto px-4 lg:px-6 py-2">
      <div className="relative flex items-center h-10 px-4 rounded-full bg-[#161616] overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.3)] border-0">
        {/* Left Speaker Icon Badge */}
        <div className="flex items-center gap-2 pr-3 flex-shrink-0 z-10 bg-[#161616]">
          <span className="text-purple-400 text-lg animate-pulse" role="img" aria-label="speaker">
            📢
          </span>
          <span className="hidden sm:inline text-xs font-bold text-purple-300 uppercase tracking-wide">
            ประกาศ
          </span>
        </div>

        {/* Running Marquee Text */}
        <div className="flex-1 overflow-hidden relative pl-3">
          <div className="animate-marquee whitespace-nowrap text-xs sm:text-sm text-zinc-300 font-medium">
            <span className="mx-4">{noticeText}</span>
            <span className="mx-4">{noticeText}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
