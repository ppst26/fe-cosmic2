"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ScrollRowProps {
  children: React.ReactNode;
  /** class ของ grid เดิมก่อนถึงจอ lg (เช่น "grid-cols-2 gap-3") — ตั้งแต่ lg เป็นแถวเลื่อนแนวนอน */
  gridClassName: string;
  /** true = เป็นแถวเลื่อนทุกขนาดจอ แสดง 3 ใบ + peek (มือถือ) ไม่มีปุ่มลูกศร */
  mobileRow?: boolean;
  /** class เพิ่มเติมของ wrapper ภายนอก */
  className?: string;
  /** desktop (lg+): grid คอลัมน์เต็มแถว ไม่ peek — ใช้กับ MostOnline 6 ใบ */
  desktopFillCols?: 6;
}

/** gap ระหว่างการ์ดในแถวเลื่อน (rem) — ใช้คำนวณความกว้างให้เห็น 6 ใบเต็ม + ใบที่ 7 โผล่ครึ่งใบ */
const GAP_REM = 0.875; // = lg:gap-3.5 · 6 ช่องว่าง = 5.25rem ใน BASIS
/** มือถือ: 3 ใบเต็ม + ใบที่ 4 โผล่ครึ่งใบ (gap-2 = 0.5rem × 3 ช่อง = 1.5rem) */
const MOBILE_BASIS = "min-w-0 shrink-0 snap-start basis-[calc((100%-1.5rem)/3.5)]";
const BASIS = "lg:basis-[calc((100%-5.25rem)/6.5)]";

/**
 * แถวการ์ดเลื่อนแนวนอนสำหรับ desktop (lg ขึ้นไป): เห็น 6 ใบ + peek ใบถัดไป พร้อมปุ่มลูกศรซ้าย/ขวา
 * ต่ำกว่า lg ใช้ grid เดิมตาม gridClassName — ใช้กับ MostOnlineSection และทุก section ใน HomePageClient
 */
export function ScrollRow({
  children,
  gridClassName,
  mobileRow = false,
  className = "",
  desktopFillCols,
}: ScrollRowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  /** อัปเดตสถานะว่าเลื่อนซ้าย/ขวาต่อได้ไหม — เรียกจาก scroll/resize */
  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [update, children]);

  /** เลื่อนทีละ ~1 หน้า (6 ใบ) */
  const scrollByPage = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.92, behavior: "smooth" });
  };

  const fillDesktop = desktopFillCols === 6;
  const showArrows = !mobileRow && !fillDesktop;
  const arrowCls =
    "absolute top-1/2 z-30 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[0_6px_18px_rgba(0,0,0,0.45)] transition-transform hover:scale-110 lg:flex";

  return (
    <div className={`relative ${className}`}>
      <div
        ref={ref}
        onScroll={update}
        className={
          mobileRow
            ? "flex snap-x snap-proximity gap-2 overflow-x-auto scroll-smooth pb-1 scrollbar-none"
            : fillDesktop
              ? `grid ${gridClassName} lg:grid lg:grid-cols-6 lg:gap-3.5`
              : `grid ${gridClassName} lg:flex lg:snap-x lg:snap-proximity lg:gap-3.5 lg:overflow-x-auto lg:scroll-smooth lg:pb-1 scrollbar-none`
        }
      >
        {React.Children.map(children, (child) => (
          <div className={mobileRow ? MOBILE_BASIS : fillDesktop ? "min-w-0 w-full" : `min-w-0 lg:shrink-0 lg:snap-start ${BASIS}`}>
            {child}
          </div>
        ))}
      </div>
      {showArrows && canLeft && (
        <button type="button" aria-label="เลื่อนไปทางซ้าย" onClick={() => scrollByPage(-1)} className={`${arrowCls} -left-3`}>
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
      )}
      {showArrows && canRight && (
        <button type="button" aria-label="เลื่อนไปทางขวา" onClick={() => scrollByPage(1)} className={`${arrowCls} -right-3`}>
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
