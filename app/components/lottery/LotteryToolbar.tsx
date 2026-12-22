"use client";

import { ReceiptText, Trophy } from "lucide-react";
import Link, { useLocale } from "@/lib/i18n/navigation";
import "./member.css";

export function LotteryToolbar({ active, children }: { active?: "slips" | "results"; children?: React.ReactNode }) {
  const en = useLocale() === "en";
  return <nav className="lotto-nav" aria-label={en ? "Lottery" : "หวย"}>
    {(["slips","results"] as const).map(key => {
      const Icon = key === "slips" ? ReceiptText : Trophy;
      const label = key === "slips" ? en ? "Slips" : "โพยหวย" : en ? "Results" : "ผลหวย";
      return <Link key={key} href={active === key ? "/lottery" : "/lottery/" + key}
        aria-current={active === key ? "page" : undefined}
        aria-label={active === key ? label + (en ? " · Home" : " · หน้าหลัก") : label}>
        <Icon size={20}/>{label}
      </Link>;
    })}
    {children}
  </nav>;
}
