"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";

/** useLayoutEffect บน client เท่านั้น — กัน warning ตอน SSR */
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** หน่วงก่อนเริ่มเล่น (ms) — ใช้เรียงลำดับหลาย block ที่โผล่พร้อมกัน */
  delayMs?: number;
}

/**
 * เผยเนื้อหาด้วย fade-up เมื่อเลื่อนมาถึง (ครั้งเดียว)
 * - ส่วนที่อยู่ในจอตั้งแต่โหลดไม่ถูกซ่อน (ไม่กระพริบ) · เฉพาะส่วนใต้จอที่ซ่อนแล้วค่อยเล่นตอนเข้าจอ
 * - เคารพ prefers-reduced-motion · สไตล์อยู่ใน app/styles/motion.css (.m-reveal)
 */
export function Reveal({ children, className = "", delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"visible" | "hidden" | "shown">("visible");

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return;

    setState("hidden");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setState("shown");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`m-reveal ${className}`}
      data-state={state}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}
