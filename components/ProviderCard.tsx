"use client";

import React from "react";
import Image from "next/image";
import type { ProviderItem } from "@/app/types/lobby";

interface ProviderCardProps {
  provider: ProviderItem;
  onClick?: () => void;
}

export const ProviderCard: React.FC<ProviderCardProps> = ({
  provider,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className="game-media-thumb group relative flex flex-col aspect-square w-full border-0 bg-[var(--bg-surface)] cursor-pointer transition-all duration-300 transform hover:-translate-y-1.5 hover:scale-[1.02] shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)] hover:shadow-[0_14px_30px_-4px_rgba(0,0,0,0.65)] hover:bg-[var(--bg-surface-2)]"
    >
      {/* Dynamic Ambient Background Art */}
      <div
        className="relative w-full h-full bg-gradient-to-b from-[#0d1530]/60 to-[#0a1024]/80 game-media-thumb flex flex-col items-center justify-center p-3"
      >
        {provider.logoSrc ? (
          <Image
            src={provider.logoSrc}
            alt={provider.name}
            fill
            sizes="(max-width: 767px) 50vw, 200px"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <>
            {/* Spotlight Effect */}
            <div className="absolute -top-10 inset-x-0 h-32 bg-white/10 rounded-full filter blur-xl pointer-events-none" />

            {/* 3D Character Illustration */}
            <div className="text-5xl sm:text-6xl filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.7)] group-hover:scale-110 transition-transform duration-300">
              {provider.name.charAt(0).toUpperCase()}
            </div>
          </>
        )}

        {/* Hover Ambient Highlight Overlay */}
        <div className="absolute inset-0 bg-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      </div>
    </div>
  );
};

