"use client";

import React from "react";
import Image from "next/image";

export interface ProviderItem {
  id: string;
  name: string;
  shortName: string;
  emoji?: string;
  image?: string;
  accentGradient?: string;
  characterEmoji?: string;
}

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
      className="group relative flex flex-col aspect-square w-full rounded-3xl border-0 bg-[#161616] overflow-hidden cursor-pointer transition-all duration-300 transform hover:-translate-y-1.5 hover:scale-[1.02] shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)] hover:shadow-[0_14px_30px_-4px_rgba(0,0,0,0.65)] hover:bg-[#1e1e1e]"
    >
      {/* Dynamic Ambient Background Art */}
      <div
        className={`relative w-full h-full ${
          provider.accentGradient ? `bg-gradient-to-b ${provider.accentGradient}` : "bg-[#161616]"
        } flex flex-col items-center justify-center p-3 overflow-hidden rounded-3xl`}
      >
        {provider.image ? (
          <Image
            src={provider.image}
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
              {provider.characterEmoji}
            </div>
          </>
        )}

        {/* Bottom Dark Gradient Mask (ความสูง 80px ตามสเปก Legend Pro) */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0b0b0b] via-[#0b0b0b]/85 to-transparent pointer-events-none" />

        {/* Provider Brand Logo & Title Overlay (Borderless Solid Pill) */}
        <div className="absolute inset-x-0 bottom-2.5 z-10 text-center px-2">
          <div className="inline-block px-3.5 py-1 rounded-full bg-[#161616]/90 backdrop-blur-sm border-0 shadow-md">
            <span className="text-xs sm:text-sm font-black text-white uppercase tracking-wider">
              {provider.name}
            </span>
          </div>
        </div>

        {/* Hover Ambient Highlight Overlay */}
        <div className="absolute inset-0 bg-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      </div>
    </div>
  );
};

