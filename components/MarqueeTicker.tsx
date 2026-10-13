"use client";

import React from "react";
import { Megaphone } from "lucide-react";
import { useT } from "@/lib/i18n/I18nProvider";

interface MarqueeTickerProps {
  /** ประกาศวิ่งจาก lobby API (fetchLobbyAnnouncements) */
  messages: readonly string[];
}

export const MarqueeTicker: React.FC<MarqueeTickerProps> = ({ messages }) => {
  const t = useT("home");
  if (messages.length === 0) return null;
  const noticeText = messages.join(" • ");

  return (
    <div className="w-full max-w-[var(--lobby-content-max)] mx-auto px-2 sm:px-4 lg:px-6 py-1.5 sm:py-2" aria-label={t("announcement.ariaLabel")}>
      <div className="relative flex items-center h-8 sm:h-10 px-3 sm:px-4 rounded-full bg-[var(--bg-surface)] overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.3)] border-0">
        {/* Left Speaker Icon Badge */}
        <div className="flex items-center gap-2 pr-2 sm:pr-3 flex-shrink-0 z-10 bg-[var(--bg-surface)]">
          <Megaphone className="h-4 w-4 sm:h-5 sm:w-5 text-zinc-400 animate-pulse" aria-hidden="true" />
          <span className="hidden sm:inline text-xs font-bold text-zinc-400 uppercase tracking-wide">
            {t("announcement.label")}
          </span>
        </div>

        {/* Running Marquee Text */}
        <div className="flex-1 overflow-hidden relative pl-1 sm:pl-3">
          <div className="animate-marquee whitespace-nowrap text-[11px] sm:text-sm text-zinc-300 font-medium">
            <span className="mx-4">{noticeText}</span>
            <span className="mx-4">{noticeText}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
