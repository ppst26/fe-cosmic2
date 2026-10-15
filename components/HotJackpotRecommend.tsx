"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "@/lib/i18n/navigation";
import { Play } from "lucide-react";
import { useT } from "@/lib/i18n/I18nProvider";
import {
  HOT_JACKPOT_RECOMMEND_ITEMS,
  type HotJackpotRecommendItem,
} from "@/app/data/hotJackpotRecommendData";

const amountFormatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** ตัวเลขแจ็คพอตขยับช้า ๆ ต่อการ์ด */
function useFluctuatingJackpot(base: number, id: string): number {
  const [value, setValue] = useState(base);
  useEffect(() => {
    setValue(base);
    const seed = id.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const timer = window.setInterval(() => {
      const bump = (seed % 47) + 8 + Math.floor(Math.random() * 40);
      setValue((prev) => prev + bump);
    }, 2800 + (seed % 1200));
    return () => window.clearInterval(timer);
  }, [base, id]);
  return value;
}

function JackpotCard({ item }: { item: HotJackpotRecommendItem }) {
  const t = useT("home");
  const jackpot = useFluctuatingJackpot(item.jackpotBase, item.id);

  return (
    <Link
      href={item.href}
      className="hot-jackpot-card group flex min-w-[min(100%,280px)] max-w-[320px] shrink-0 snap-start items-center gap-3 rounded-md border border-[var(--t-ga,var(--primary-start))] bg-[radial-gradient(ellipse_90%_80%_at_50%_100%,color-mix(in_srgb,var(--t-ga,var(--primary-start))_38%,transparent),transparent_75%)] bg-[color:var(--bg-surface)] p-3 transition hover:border-[var(--t-gb,var(--primary-end))] hover:brightness-105 no-underline"
    >
      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-[var(--bg-surface)]">
        <Image src={item.coverSrc} alt="" fill sizes="56px" className="object-cover" />
      </div>
      <div className="min-w-0 flex-1">
        <h4 className="truncate text-sm font-bold text-white">{item.gameTitle}</h4>
        <p className="truncate text-[10px] font-mono text-zinc-500">{item.playerMasked}</p>
        <p className="mt-0.5 text-[10px] font-medium text-zinc-400">{t("hotJackpot.amountLabel")}</p>
        <p className="text-base font-extrabold tabular-nums tracking-tight text-[var(--text-gold)]">
          {amountFormatter.format(jackpot)}
        </p>
      </div>
      <span
        className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,var(--t-ga,var(--primary-start)),var(--t-gb,var(--primary-end)))] text-[#ffffff] shadow-[0_2px_8px_rgba(0,0,0,0.35)] transition group-hover:scale-105"
        aria-hidden="true"
      >
        <Play className="h-4 w-4 fill-current pl-0.5" />
      </span>
    </Link>
  );
}

/** แถบแนะนำเกมแตกดี — ใช้บนหน้าแรก (HomePageClient · GameLobbySection) */
export function HotJackpotRecommend({ className = "" }: { className?: string }) {
  const t = useT("home");

  return (
    <section className={`w-full ${className}`} aria-labelledby="hot-jackpot-recommend-title">
      <div className="mb-3 flex items-center gap-2">
        <div className="relative h-7 w-7 shrink-0">
          <Image src="/assets/gems/diamond.avif" alt="" fill className="object-contain" />
        </div>
        <h2 id="hot-jackpot-recommend-title" className="text-base font-extrabold tracking-wide text-white sm:text-lg">
          {t("hotJackpot.title")}
        </h2>
      </div>
      <div
        className="h-px w-full bg-gradient-to-r from-transparent via-[var(--t-ga,var(--primary-start))] to-transparent"
        aria-hidden="true"
      />
      <div
        className="hot-jackpot-track -mx-1 mt-3 flex gap-3 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory"
      >
        {HOT_JACKPOT_RECOMMEND_ITEMS.map((item) => (
          <JackpotCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
