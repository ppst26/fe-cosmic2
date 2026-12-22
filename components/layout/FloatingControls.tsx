"use client";

import React, { useState, useEffect } from "react";
import { useLocale, usePathname } from "@/lib/i18n/navigation";
import dynamic from "next/dynamic";
import { Crown, Zap, MessageCircle } from "lucide-react";
import { useCosmicDesign } from "@/lib/theme";
import { useAuth } from "@/app/components/auth/AuthProvider";
import { useLogoutConfirm } from "@/app/hooks/useLogoutConfirm";
import { useAuthUI } from "@/context/AuthUIContext";
import { useInFeatureChrome } from "./FeatureChromeContext";

const SupportChat = dynamic(() => import("../SupportChat").then(m => m.SupportChat));

interface FloatingControlsProps {
  onOpenChat?: () => void;
}

const FloatingControlsImpl: React.FC<FloatingControlsProps> = ({
  onOpenChat,
}) => {
  const { isAuthenticated: isLoggedIn } = useAuth();
  const { openLogoutConfirm, LogoutConfirmDialog } = useLogoutConfirm();
  const { openLogin } = useAuthUI();
  const home = usePathname() === "/";
  const cosmic = useCosmicDesign();
  const legacyHome = home && !cosmic;
  const en = useLocale() === "en";
  const [chatOpen, setChatOpen] = useState(false);
  useEffect(() => {
    if (legacyHome) return;
    const open = () => setChatOpen(true);
    window.addEventListener("member-support", open);
    return () => window.removeEventListener("member-support", open);
  }, [legacyHome]);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="cm2-controls fixed bottom-[calc(80px+env(safe-area-inset-bottom,0px))] right-3 z-40 flex flex-col items-center gap-3 md:bottom-6 md:right-5">
      {/* Scroll to Top */}
      {home && showScrollTop && (
        <button
          onClick={scrollToTop}
          title="เลื่อนขึ้นด้านบน"
          className="hidden md:flex w-11 h-11 rounded-full bg-[var(--bg-surface)] text-zinc-400 hover:text-zinc-200 hover:bg-[var(--bg-surface-2)] items-center justify-center transition-all cursor-pointer active:scale-95 border-0"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      )}

      {/* Quick Demo State Switcher (สลับดู UI ก่อน/หลังล็อกอิน) */}
      {legacyHome && <button
        onClick={() => {
          if (isLoggedIn) {
            openLogoutConfirm();
          } else {
            openLogin();
          }
        }}
        title={isLoggedIn ? "คลิกเพื่อสลับเป็น: ยังไม่เข้าสู่ระบบ (Guest)" : "คลิกเพื่อสลับเป็น: เข้าสู่ระบบแล้ว (Member)"}
        className={`hidden md:flex group relative px-3.5 py-2 rounded-full border-0 transition-all duration-300 active:scale-95 cursor-pointer items-center gap-2 ${
          isLoggedIn
            ? "bg-[var(--bg-surface-2)] text-zinc-200 font-extrabold"
            : "bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-2)] text-zinc-400 font-bold"
        }`}
      >
        {isLoggedIn ? <Crown className="h-4 w-4" aria-hidden="true" /> : <Zap className="h-4 w-4" aria-hidden="true" />}
        <span className="text-[11px] whitespace-nowrap">
          {isLoggedIn ? "สลับเป็น Guest" : "สลับเป็น Member"}
        </span>
      </button>}

      {/* Live Chat Support FAB (Solid Color, No Drop Shadow) */}
      <button
        onClick={legacyHome ? onOpenChat : () => setChatOpen(true)}
        aria-label={legacyHome ? undefined : en ? "Open chat" : "เปิดแชท"}
        title="ติดต่อฝ่ายบริการลูกค้า 24 ชม."
        className="relative w-12 h-12 rounded-full bg-[var(--bg-surface-2)] hover:bg-[var(--surface-4)] text-zinc-300 flex items-center justify-center hover:scale-110 active:scale-95 transition-all cursor-pointer border-0"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-[#070c13] animate-ping" />
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-[#070c13]" />
      </button>
      {!legacyHome && chatOpen && <SupportChat close={() => setChatOpen(false)} />}
      <LogoutConfirmDialog />
    </div>
  );
};

/** อยู่ใน FeatureChromeShell แล้ว = shell วาดปุ่มลอยให้ครั้งเดียว · ไม่วาดซ้ำจากหน้า */
export const FloatingControls: React.FC<FloatingControlsProps> = (props) =>
  useInFeatureChrome() ? null : <FloatingControlsImpl {...props} />;
