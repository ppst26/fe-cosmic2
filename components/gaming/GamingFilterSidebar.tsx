"use client";

import React from "react";
import Link from "@/lib/i18n/navigation";
import { GamingProviderNavTile } from "@/components/gaming/GamingProviderNavTile";
import type { GamingCategoryMeta } from "@/lib/gamingCategories";
import type { GamingProviderEntry } from "@/lib/gamingProviders";

interface GamingFilterSidebarProps {
  meta: GamingCategoryMeta;
  providers: GamingProviderEntry[];
  /** key ค่ายที่เลือกอยู่ (หน้ารายเกมในค่าย) — ไม่ส่ง = หน้ารวมหมวด */
  activeKey?: string;
  /** จำนวนผลลัพธ์ที่กำลังแสดง */
  resultCount: number;
  /** หน่วยของผลลัพธ์ เช่น "เกม" / "ค่าย" */
  resultUnit: string;
}

/** หมวดที่แสดงโลโก้ค่ายใน sidebar/แถบสลับค่าย — สล็อต ยิงปลา เกมไพ่ (คาสิโน/กีฬาไม่มี) */
export function categoryShowsProviderLogos(meta: GamingCategoryMeta): boolean {
  return meta.id === "slot" || meta.id === "fish" || meta.id === "card";
}

/** แถวโลโก้ค่ายแนวนอนสำหรับมือถือ (สล็อต/ยิงปลา) — แทน sidebar ตัวกรองที่ซ่อนต่ำกว่า lg */
export function GamingProviderChips({
  providers,
  activeKey,
}: {
  providers: GamingProviderEntry[];
  activeKey?: string;
}) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none lg:hidden">
      {providers.map((p) => (
        <div key={p.key} className="w-[4.5rem] shrink-0">
          <GamingProviderNavTile provider={p} href={p.href} active={p.key === activeKey} className="!aspect-[3/2]" />
        </div>
      ))}
    </div>
  );
}

/**
 * Sidebar "ตัวกรอง" ฝั่งซ้ายของหน้าหมวดเกม (desktop) — หัวไล่สีธีม + โลโก้ค่าย (เฉพาะสล็อต/ยิงปลา) + จำนวนผลลัพธ์ + ปุ่มล้าง
 * ถูกเรียกจาก GamingProvidersView (หน้ารวมหมวด) และ GamingGamesView (หน้ารายเกมในค่าย)
 */
export function GamingFilterSidebar({
  meta,
  providers,
  activeKey,
  resultCount,
  resultUnit,
}: GamingFilterSidebarProps) {
  const showLogos = categoryShowsProviderLogos(meta);

  return (
    <aside className="gaming-filter-sidebar hidden w-[17.5rem] shrink-0 self-start lg:block xl:w-[19rem]">
      <div className="card-head rounded-t-[1.25rem] px-4 py-3.5 text-center text-base font-extrabold">
        ตัวกรอง
      </div>

      {showLogos ? (
        <>
          <div className="gaming-filter-bar flex items-center justify-between px-4 py-1.5 text-[11px]">
            <span className="font-extrabold">ค้นหาค่ายเกม</span>
            <span className="opacity-80">เลือกอย่างใดอย่างหนึ่ง</span>
          </div>
          <div className="gaming-filter-logos grid max-h-[26rem] grid-cols-3 gap-2 overflow-y-auto p-3">
            {providers.map((p) => (
              <GamingProviderNavTile
                key={p.key}
                provider={p}
                href={p.href}
                active={p.key === activeKey}
                className="!aspect-[3/2]"
              />
            ))}
          </div>
        </>
      ) : null}

      <div className="space-y-3 p-3 pt-2">
        <div className="gaming-filter-result flex items-center justify-between rounded-xl px-3.5 py-3 text-sm">
          <span>พบเกมส์ที่คุณค้นหา</span>
          <span className="font-bold">
            {resultCount.toLocaleString("en-US")} {resultUnit}
          </span>
        </div>
        <Link
          href={meta.basePath}
          className="gaming-filter-clear flex h-11 w-full items-center justify-center rounded-xl text-sm font-extrabold no-underline"
        >
          ล้าง
        </Link>
      </div>
    </aside>
  );
}
