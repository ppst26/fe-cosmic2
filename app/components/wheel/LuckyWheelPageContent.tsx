"use client";

import { useMemberPreview } from "@/app/hooks/api/memberPreview";
import { spin, wheelPreview } from "@/lib/api/memberPreview";
import React, { useCallback, useState } from "react";
import Image from "next/image";
import Link, { usePathname } from "@/lib/i18n/navigation";
import { ArrowLeft, Gem, Ticket } from "lucide-react";
import { useWheel } from "@/app/hooks/api/member";
import { spinWheel, type WheelData } from "@/lib/api/wheel";
import { useToastOptional } from "@/context/ToastContext";
import { useRequireAuthAction } from "@/app/hooks/useRequireAuthAction";
import type { WheelPrizeHistoryRow, WheelSegment, WheelSpinMethod } from "@/app/types/reward";
import { resolveWheelTheme } from "@/lib/domain/wheelTheme";
import { formatGemsBalance } from "@/lib/format";
import { useT } from "@/lib/i18n/I18nProvider";
import { ResourceGate } from "../ui/ResourceGate";
import { CosmicFortuneWheel } from "./CosmicFortuneWheel";
import { LuckyWheelLiveWinners } from "./LuckyWheelLiveWinners";
import { LuckyWheelPrizeHistory } from "./LuckyWheelPrizeHistory";

/**
 * หน้าเล่นวงล้อพารวย — โหลดข้อมูลวงล้อแล้วส่งให้ LuckyWheelPlay (state เริ่มต้นมาจากข้อมูลที่โหลดแล้ว)
 */
export function LuckyWheelPageContent({ embedded = false }: { embedded?: boolean }) {
  const t = useT("rewards");
  const wheel = useWheel();
  return (
    <ResourceGate resource={wheel} loadingLabel={t("wheel.loading")} errorTitle={t("wheel.loadError")}>
      {(data) => <LuckyWheelPlay wheel={data} embedded={embedded} />}
    </ResourceGate>
  );
}

function LuckyWheelPlay({ wheel: source, embedded }: { wheel: WheelData; embedded: boolean }) {
  const t = useT("rewards");
  const wide = usePathname() !== "/" && !embedded;
  const { feature, en, data, update } = useMemberPreview();
  const wheel = feature ? wheelPreview(source, en) : source;
  const segmentDeg = 360 / wheel.segments.length;
  /** เวลาหมุนจากธีม — ใช้ทั้ง transition ของวงและจังหวะประกาศผล */
  const spinDurationMs = resolveWheelTheme(wheel.theme).spinDurationMs;
  const [legacyGems, setGemsBalance] = useState(wheel.initialGems);
  const [legacyTickets, setTicketCount] = useState(wheel.initialTickets);
  const gemsBalance = feature ? data.gems : legacyGems;
  const ticketCount = feature ? data.tickets : legacyTickets;
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [lastWin, setLastWin] = useState<string | null>(null);
  const [recentHistoryRows, setRecentHistoryRows] = useState<WheelPrizeHistoryRow[]>([]);
  const { showToast } = useToastOptional();
  const { requireAuth } = useRequireAuthAction();

  const currentGemsCost = wheel.gemsPerSpin;
  const currentTicketCost = wheel.ticketsPerSpin;

  const canAffordGems = gemsBalance >= currentGemsCost;
  const canAffordTicket = ticketCount >= currentTicketCost && ticketCount > 0;

  const handleSpin = useCallback(async (spinMethod: WheelSpinMethod) => {
    if (spinning) return;
    // ต้องล็อกอินก่อน — ไม่ล็อกอินเปิด login sheet แล้วหยุด
    if (!requireAuth()) return;
    if (!(spinMethod === "gems" ? canAffordGems : canAffordTicket)) {
      if (feature) showToast(t(spinMethod === "ticket" ? "wheel.noTickets" : "wheel.notEnoughGems"), "error");
      return;
    }

    // ล็อกปุ่มทันทีระหว่างรอผลจาก spinWheel (mock → POST /api/wheel/spin) กันกดซ้ำ
    setSpinning(true);
    const res = await spinWheel({ method: spinMethod, segmentCount: wheel.segments.length });
    if (!res.ok) {
      setSpinning(false);
      showToast(res.error, "error");
      return;
    }
    const targetIndex = res.data.segmentIndex;
    const segment: WheelSegment = wheel.segments[targetIndex];
    const extraTurns = 5 * 360;
    const targetAngle = 360 - targetIndex * segmentDeg - segmentDeg / 2;
    const currentMod = ((rotation % 360) + 360) % 360;
    const delta = (targetAngle - currentMod + 360) % 360;
    const nextRotation = rotation + extraTurns + delta;

    if (feature) {
      await update(state => spin(state, {
        id: "ph-" + Date.now(),
        atLabel: new Date().toLocaleString(en ? "en-GB" : "th-TH", { dateStyle: "short", timeStyle: "short" }),
        prizeKind: segment.kind,
        prizeName: t(`wheel.prizeKind.${segment.kind}`),
        amount: segment.label.replace(/[^\d.]/g, ""),
        method: spinMethod,
      }), "wheel");
    } else if (spinMethod === "gems") {
      setGemsBalance((b) => Math.max(0, b - currentGemsCost));
    } else {
      setTicketCount((tc) => Math.max(0, tc - currentTicketCost));
    }

    setRotation(nextRotation);

    window.setTimeout(() => {
      setSpinning(false);
      setLastWin(t("wheel.winMessage", { prize: segment.label }));
      if (feature) return;
      const row: WheelPrizeHistoryRow = {
        id: `ph-${Date.now()}`,
        atLabel: t("wheel.justNow"),
        prizeKind: segment.kind,
        prizeName: t(`wheel.prizeKind.${segment.kind}`),
        amount: segment.label.replace(/[^\d.]/g, "") || "—",
        method: spinMethod,
      };
      setRecentHistoryRows((prev) => [row, ...prev].slice(0, 5));
    }, spinDurationMs);
  }, [t, showToast, requireAuth, spinDurationMs, canAffordGems, canAffordTicket, currentGemsCost, currentTicketCost, rotation, segmentDeg, spinning, wheel.segments, feature, en, update]);

  return (
    <div className={`lucky-wheel-page ${embedded ? "lucky-wheel-page--embedded" : ""}`}>
      <div className="relative flex w-full items-center justify-between gap-3 px-1 py-1 sm:px-2">
        <Link
          href="/"
          className="flex h-10 w-10 shrink-0 items-center justify-start text-white hover:text-white/80 active:scale-90 transition-transform"
          aria-label={t("wheel.backHome")}
        >
          <ArrowLeft className="h-6 w-6" />
        </Link>
        <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center text-center pointer-events-none">
          <h1 className="text-base font-black text-white sm:text-lg leading-tight">{t("wheel.title")}</h1>
          <p className="hidden text-xs sm:text-[13px] text-zinc-400 sm:block">{t("wheel.subtitle")}</p>
        </div>

      </div>

      <div className={wide ? "mx-auto grid w-full max-w-[1146px] gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,1fr)] lg:items-start" : "contents"}>
      <div className={wide ? "flex min-w-0 flex-col items-center lg:col-start-2 lg:row-start-1" : "flex w-full flex-col items-center"}>
        <div className="relative flex w-full max-w-[420px] sm:max-w-[460px] flex-col items-center justify-center pt-2">
          {/* การ์ดยอดคงเหลือ — เพชร (ซ้าย, กดไปร้านเพชร) · ตั๋ว (ขวา) */}
          <div className="wheel-balance-row">
            <Link href="/gems-store" className="wheel-balance wheel-balance--link" aria-label={t("wheel.gemsBalanceAria")}>
              <span className="wheel-balance__icon wheel-balance__icon--gems" aria-hidden="true">
                <Image src="/assets/gems/diamond.avif" alt="" width={800} height={800} sizes="64px" className="wheel-balance__img" />
              </span>
              <span className="wheel-balance__label">{t("wheel.gemsLabel")}</span>
              <span className="wheel-balance__value">{formatGemsBalance(gemsBalance)}</span>
            </Link>
            <div className="wheel-balance" aria-label={t("wheel.ticketsAria")}>
              <span className="wheel-balance__icon wheel-balance__icon--ticket" aria-hidden="true">
                <Image src="/menu-icon/coupon.webp" alt="" width={96} height={96} className="wheel-balance__img" />
              </span>
              <span className="wheel-balance__label">{t("wheel.ticketLabel")}</span>
              <span className="wheel-balance__value">{ticketCount}</span>
            </div>
          </div>
          <CosmicFortuneWheel
            onSpin={feature ? () => void handleSpin(canAffordGems || !canAffordTicket ? "gems" : "ticket") : undefined}
            segments={wheel.segments}
            rotationDeg={rotation}
            spinning={spinning}
            theme={wheel.theme}
          />

          <div className="mt-2 flex items-center justify-center gap-1.5" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#f9c93c]" />
          </div>
        </div>

        {/* ปุ่มหมุน 2 ปุ่ม — ซ้ายใช้เพชร (ม่วง) · ขวาใช้ตั๋ว (เหลือง) · สไตล์ 3D ใน .wheel-spin-btn */}
        <div className="wheel-spin-actions">
          {(
            [
              { id: "gems" as const, Icon: Gem, cost: wheel.gemsPerSpin.toFixed(2), ok: canAffordGems, aria: t("wheel.useGems", { amount: wheel.gemsPerSpin.toFixed(2) }) },
              { id: "ticket" as const, Icon: Ticket, cost: String(wheel.ticketsPerSpin), ok: canAffordTicket, aria: t("wheel.useTickets", { count: wheel.ticketsPerSpin }) },
            ] as const
          ).map(({ id, Icon, cost, ok, aria }) => (
            <button
              key={id}
              type="button"
              disabled={spinning}
              data-dimmed={!ok}
              aria-label={`${t("wheel.spinNow")} — ${aria}`}
              onClick={() => handleSpin(id)}
              className={`wheel-spin-btn wheel-spin-btn--${id}`}
            >
              <span className="wheel-spin-btn__title">{spinning ? t("wheel.spinning") : t("wheel.spinNow")}</span>
              <span className="wheel-spin-btn__cost">
                <Icon size={14} strokeWidth={2.5} aria-hidden="true" />
                {cost}
              </span>
            </button>
          ))}
        </div>

        <div className="flex w-full max-w-[340px] flex-col items-center">
          {!canAffordGems ? (
            <Link href="/gems-store" className="mt-2.5 text-xs font-bold text-purple-300 underline decoration-purple-400/40 underline-offset-4 transition-colors hover:text-purple-200">
              {t("wheel.notEnoughGems")}
            </Link>
          ) : !canAffordTicket ? (
            <span className="mt-2.5 text-xs text-zinc-400">{t("wheel.noTickets")}</span>
          ) : (
            <span className="mt-2.5 text-xs text-zinc-400">{t("wheel.hint")}</span>
          )}

          {lastWin ? (
            <div className="mt-2 text-center text-xs font-bold text-emerald-400 animate-fade-in" role="status">
              {lastWin}
            </div>
          ) : null}
        </div>
      </div>

      <div className={wide ? "contents" : "mx-auto flex w-full max-w-[640px] flex-col gap-4 pt-4 lg:max-w-none lg:grid lg:grid-cols-2 lg:gap-5"}>
        <LuckyWheelPrizeHistory variant={wide ? "sidebar" : "default"} extraRows={feature ? data.history : recentHistoryRows} />
        <LuckyWheelLiveWinners variant={wide ? "sidebar" : "default"} />
      </div>
      </div>

      <p className="pt-2 text-center text-xs text-zinc-500">{t("wheel.sampleNote")}</p>
    </div>
  );
}
