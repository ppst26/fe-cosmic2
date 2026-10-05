"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { resolveProviderRoute } from "@/lib/gamingRoutes";

export interface GameItem {
  id: string;
  name: string;
  provider: string;
  players: string;
  tag?: "HOT" | "NEW";
  emoji?: string;
  image?: string;
  bgGradient?: string;
}

interface GameCardProps {
  game: GameItem;
  featured?: boolean;
}

export const GameCard: React.FC<GameCardProps> = ({ game, featured = false }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const href = resolveProviderRoute(game.provider);

  const className = `group relative flex flex-col rounded-3xl overflow-hidden cursor-pointer border-0 bg-[#161616] transition-all duration-300 transform hover:-translate-y-1.5 hover:scale-[1.03] hover:z-20 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)] hover:shadow-[0_14px_30px_-4px_rgba(0,0,0,0.65)] hover:bg-[#1e1e1e] no-underline ${
    featured ? "row-span-2 aspect-[3/4]" : "aspect-[3/4]"
  }`;

  const inner = (
    <>
      {/* Game Visual Art Canvas */}
      <div
        className={`relative w-full h-full ${
          game.bgGradient ? `bg-gradient-to-br ${game.bgGradient}` : "bg-[#161616]"
        } flex items-center justify-center overflow-hidden rounded-3xl`}
      >
        {game.image ? (
          <Image
            src={game.image}
            alt={game.name}
            fill
            sizes="(max-width: 767px) 50vw, 260px"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          /* Visual Character / Icon */
          <span
            className={`filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.8)] transition-transform duration-300 group-hover:scale-110 ${
              featured ? "text-8xl sm:text-9xl" : "text-5xl sm:text-6xl"
            }`}
          >
            {game.emoji}
          </span>
        )}

        {/* Ambient Radial Spotlight */}
        {!game.image && (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.2),transparent_70%)] pointer-events-none" />
        )}

        {/* Top Badges (HOT / NEW - Solid Style, No Drop Shadow) */}
        {game.tag && (
          <div className="absolute top-2.5 left-2.5 z-10">
            <span
              className={`inline-block px-2.5 py-0.5 text-[10px] font-black rounded-full text-white uppercase tracking-wider ${
                game.tag === "HOT" ? "bg-[#e10000]" : "bg-[#34a200]"
              }`}
            >
              {game.tag === "HOT" ? "ฮิต" : "ใหม่"}
            </span>
          </div>
        )}

        {/* Favorite Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
          className={`absolute top-2 right-2 z-10 w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer border-0 ${
            isFavorite
              ? "bg-[#ef4444] text-white scale-110"
              : "bg-black/50 text-zinc-300 hover:text-white hover:bg-black/80"
          }`}
        >
          <svg
            className="w-3.5 h-3.5"
            fill={isFavorite ? "currentColor" : "none"}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>

        {/* Bottom Live Player Count Pill (Solid Style) */}
        <div className="absolute bottom-10 right-2 z-10 flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-sm text-[10px] font-bold text-zinc-300 border-0">
          <span>👥</span>
          <span>{game.players}</span>
        </div>

        {/* Bottom Title Bar Overlay */}
        <div className="absolute inset-x-0 bottom-0 py-2 px-2.5 bg-gradient-to-t from-black via-black/85 to-transparent flex flex-col justify-end text-center z-10">
          <p className="text-xs font-bold text-white truncate">
            {game.name}
          </p>
          <p className="text-[10px] text-purple-300/80 font-medium truncate -mt-0.5">
            {game.provider}
          </p>
        </div>

        {/* Hover Play Button Overlay (Solid Color, No Drop Shadow) */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-200 z-20 pointer-events-none">
          <div className="w-12 h-12 rounded-full bg-[#f9c93c] flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform pl-0.5">
            <svg className="w-5 h-5 text-[#26262a] fill-current" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      </div>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={className} style={{ transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)" }}>
        {inner}
      </Link>
    );
  }

  return (
    <div className={className} style={{ transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)" }}>
      {inner}
    </div>
  );
};

