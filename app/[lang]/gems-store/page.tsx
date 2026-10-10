"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Breadcrumb } from "@/components/Breadcrumb";
import { HeaderBar } from "@/components/layout/HeaderBar";
import { Footer } from "@/components/layout/Footer";
import { Calendar, Clock, ChevronDown, ChevronUp, Info, X } from "lucide-react";
import { ResourceGate } from "@/app/components/ui/ResourceGate";
import { useGemsStore } from "@/app/hooks/api/member";
import type { GemsStoreData } from "@/lib/api/gemsStore";
import type { GemsStorePackage } from "@/app/types/reward";
import { formatGemsBalance } from "@/lib/format";
import { useT } from "@/lib/i18n/I18nProvider";
import { useFormat } from "@/lib/i18n/useFormat";

const DIAMOND_GEM_SRC = "/assets/gems/diamond.avif";

/** ไอคอนเพชรมาตรฐานหน้าร้านค้า — ใช้ public/assets/gems/diamond.avif */
function DiamondGemIcon({
  boxClassName = "relative h-4 w-4 shrink-0",
  sizes = "16px",
}: {
  boxClassName?: string;
  sizes?: string;
}) {
  return (
    <span className={boxClassName} aria-hidden="true">
      <Image src={DIAMOND_GEM_SRC} alt="" fill sizes={sizes} className="object-contain" />
    </span>
  );
}

function formatCreditAmount(value: number): string {
  return new Intl.NumberFormat("th-TH").format(value);
}

/** ภาพกองเหรียญ/ธนิบัตในการ์ดแพ็ก — จาก public/assets/coins */
function CoinPackArt({
  src,
  boxClassName = "relative h-12 w-12 shrink-0 sm:h-14 sm:w-14",
}: {
  src: string;
  boxClassName?: string;
}) {
  return (
    <span className={boxClassName} aria-hidden="true">
      <Image src={src} alt="" fill sizes="56px" className="object-contain object-center drop-shadow-[0_6px_12px_rgba(0,0,0,0.35)]" />
    </span>
  );
}

export default function ShopPage() {
  const t = useT("rewards");
  const gemsStore = useGemsStore();

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white flex flex-col selection:bg-purple-500 selection:text-[#26262a]">
      <HeaderBar />
      <main className="flex-1 w-full max-w-2xl mx-auto px-3.5 sm:px-5 py-3 sm:py-5">
        <Breadcrumb
          items={[
            { label: "หน้าแรก", href: "/" },
            { label: t("gemsStore.title") },
          ]}
          shareTitle={`${t("gemsStore.title")} - CMB Neptune`}
        />
        <ResourceGate resource={gemsStore} loadingLabel={t("gemsStore.loading")} errorTitle={t("gemsStore.loadError")}>
          {(data) => <GemsStoreView store={data} />}
        </ResourceGate>
      </main>
      <Footer />
    </div>
  );
}

/** เนื้อหาหลังโหลดเสร็จ — ยอดเพชรเริ่มจาก API แล้วหักในเครื่องหลังแลก (เหมือน glass) */
function GemsStoreView({ store }: { store: GemsStoreData }) {
  const t = useT("rewards");
  const fmt = useFormat();
  const [diamonds, setDiamonds] = useState<number>(store.balance);
  const { dailyUsed: dailyCount, dailyLimit, weeklyUsed: weeklyCount, weeklyLimit } = store.quota;
  const [selectedPkg, setSelectedPkg] = useState<GemsStorePackage | null>(null);
  const [isRedeeming, setIsRedeeming] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);

  const handleOpenConfirm = (pkg: GemsStorePackage) => {
    if (diamonds < pkg.gemsCost) return;
    setSelectedPkg(pkg);
  };

  const handleConfirmExchange = async () => {
    if (!selectedPkg || diamonds < selectedPkg.gemsCost) return;
    setIsRedeeming(true);
    try {
      setDiamonds((prev) => prev - selectedPkg.gemsCost);
      setSelectedPkg(null);
    } finally {
      setIsRedeeming(false);
    }
  };

  return (
    <>
        {/* 3. Diamonds Overview Banner (Black-Purple Solid Theme) */}
        <div className="rounded-[22px] bg-[#161616] p-4 sm:p-5 mt-2 mb-5 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)]">
          {/* Top Row: Balance Header */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <DiamondGemIcon boxClassName="relative h-8 w-8 shrink-0 sm:h-9 sm:w-9" sizes="36px" />
                <h1 className="text-lg sm:text-xl font-black text-white tracking-wide">
                  {t("gemsStore.summary.balanceLabel")}
                </h1>
              </div>
            </div>

            {/* Right Diamond Counter */}
            <div className="text-right">
              <div className="text-2xl sm:text-3xl font-black font-mono text-display-accent tracking-tight">
                {formatGemsBalance(diamonds)}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-[1px] bg-white/[0.06] my-3.5" />

          {/* Quota Indicators */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-[13px]">
            {/* Daily Quota */}
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-icon-accent" />
              <span className="text-zinc-300">{t("gemsStore.summary.today")}</span>
              <span className="font-bold text-white font-mono bg-[#1e1e1e] px-2 py-0.5 rounded-md">
                {dailyCount} / {dailyLimit}
              </span>
            </div>

            {/* Weekly Quota */}
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-icon-accent" />
              <span className="text-zinc-300">{t("gemsStore.summary.thisWeek")}</span>
              <span className="font-bold text-white font-mono bg-[#1e1e1e] px-2 py-0.5 rounded-md">
                {weeklyCount} / {weeklyLimit}
              </span>
            </div>
          </div>

          {/* Rules Micro-Text */}
          <div className="mt-3 pt-2.5 border-t border-white/[0.04] text-[11px] text-zinc-400 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>{store.resetNotice}</span>
            <span>•</span>
            <span className="text-meta-gold font-bold">{store.rateLabel}</span>
          </div>
        </div>

        {/* 4. Section Title: แลกเครดิต */}
        <div className="flex items-center justify-between mb-3 px-1">
          <div className="flex items-center gap-2">
            <h2 className="text-base sm:text-lg font-black text-white tracking-wide">
              {t("gemsStore.redeemHeading")}
            </h2>
          </div>
        </div>

        {/* 5. Exchange Packages Grid — 4 คอลัมน์ */}
        <div className="grid grid-cols-4 gap-1.5 sm:gap-2.5 mb-5 select-none">
          {store.packages.map((pkg) => {
            const canAfford = diamonds >= pkg.gemsCost;

            return (
              <div
                key={pkg.id}
                className={`relative rounded-2xl bg-[#161616] p-2 sm:p-2.5 flex flex-col items-center justify-between text-center transition-all ${
                  canAfford
                    ? "hover:bg-[#1c1c1c] border-0"
                    : "opacity-65"
                }`}
              >
                {/* ภาพเครดิตตามระดับยอด (coins1 น้อย → coins4 มาก) */}
                <div className="my-0.5 flex min-h-[2.5rem] items-center justify-center sm:min-h-[2.75rem]">
                  <CoinPackArt
                    src={pkg.coinSrc}
                    boxClassName="relative h-10 w-10 shrink-0 sm:h-11 sm:w-11"
                  />
                </div>

                {/* Credit Title */}
                <div className="mt-0.5 w-full min-w-0">
                  <h3 className="text-[9px] sm:text-[11px] font-black text-white leading-tight">
                    {fmt.credits(pkg.credits)}
                  </h3>

                  {/* Cost in Gems */}
                  <div className="flex items-center justify-center gap-0.5 mt-0.5">
                    <DiamondGemIcon boxClassName="relative h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" sizes="14px" />
                    <span className="text-[9px] sm:text-[11px] font-black font-mono text-display-accent leading-none">
                      {formatGemsBalance(pkg.gemsCost)}
                    </span>
                  </div>
                </div>

                {/* Action Button: แลก / ไม่พอ */}
                <div className="w-full mt-1.5 sm:mt-2">
                  {canAfford ? (
                    <button
                      type="button"
                      onClick={() => handleOpenConfirm(pkg)}
                      aria-label={t("gemsStore.redeemAria", { credits: fmt.credits(pkg.credits) })}
                      className="w-full h-7 sm:h-8 rounded-lg button-dark-purple text-[10px] sm:text-xs font-extrabold cursor-pointer border-0 active:scale-95 transition-transform flex items-center justify-center px-0.5"
                    >
                      {t("gemsStore.redeemShort")}
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="w-full h-7 sm:h-8 rounded-lg bg-[#1d1d1d] text-zinc-500 text-[10px] sm:text-xs font-extrabold cursor-not-allowed border-0 flex items-center justify-center px-0.5"
                    >
                      {t("gemsStore.notEnoughShort")}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* 6. Terms & Conditions Accordion */}
        <div className="rounded-[20px] bg-[#161616] overflow-hidden my-3">
          <button
            type="button"
            onClick={() => setIsTermsOpen(!isTermsOpen)}
            className="w-full flex items-center justify-between p-4 text-left cursor-pointer hover:bg-white/[0.02] transition-colors border-0 bg-transparent"
          >
            <div className="flex items-center gap-2.5">
              <div className="icon-chip-accent w-7 h-7 rounded-lg text-xs">
                <Info className="w-4 h-4" />
              </div>
              <span className="text-sm font-bold text-zinc-200">
                {t("gemsStore.termsTitle")}
              </span>
            </div>
            {isTermsOpen ? (
              <ChevronUp className="w-5 h-5 text-zinc-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-zinc-400" />
            )}
          </button>

          {isTermsOpen && (
            <div className="px-4 pb-4 pt-1 text-xs text-zinc-400 border-t border-white/[0.04] space-y-2 animate-fade-in">
              <ul className="space-y-1.5 list-disc list-inside text-zinc-300">
                {store.terms.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      {/* 7. Exchange Confirmation Modal */}
      {selectedPkg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-[3px] animate-fade-in select-none">
          <div className="m-dialog-panel relative w-full max-w-[360px] rounded-[24px] p-5 text-white sm:p-6 animate-scale-up">
            {/* Close Button */}
            <button
              type="button"
              onClick={() => !isRedeeming && setSelectedPkg(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#1e1e1e] hover:bg-[#282828] text-zinc-400 hover:text-white flex items-center justify-center border-0 cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header */}
            <div className="text-center pb-3">
              <div className="relative mx-auto mb-2 h-14 w-14 sm:h-16 sm:w-16">
                <DiamondGemIcon boxClassName="relative h-full w-full" sizes="64px" />
              </div>
              <h3 className="text-lg font-black text-white">{t("gemsStore.confirm.title", { amount: formatCreditAmount(selectedPkg.credits) })}</h3>
              <p className="text-xs text-zinc-400 mt-0.5">
                {t("gemsStore.confirm.subtitle", {
                  gems: formatGemsBalance(selectedPkg.gemsCost),
                  credits: formatCreditAmount(selectedPkg.credits),
                })}
              </p>
            </div>

            {/* Details Box */}
            <div className="my-3 p-3.5 rounded-2xl bg-[#0d0d0d] border-0 space-y-2.5 text-xs sm:text-[13px]">
              <div className="flex items-center justify-between text-zinc-400">
                <span>{t("gemsStore.confirm.gemsUsed")}</span>
                <span className="font-bold text-rose-400 font-mono text-sm">
                  - {formatGemsBalance(selectedPkg.gemsCost)}
                </span>
              </div>
              <div className="flex items-center justify-between text-zinc-400">
                <span>{t("gemsStore.confirm.creditsLabel")}</span>
                <span className="font-black text-emerald-400 font-mono text-base">
                  + {formatCreditAmount(selectedPkg.credits)}
                </span>
              </div>
              <div className="h-[1px] bg-white/[0.06] my-1" />
              <div className="flex items-center justify-between text-zinc-400">
                <span>{t("gemsStore.confirm.balanceAfter")}</span>
                <span className="font-bold text-display-accent font-mono">
                  {formatGemsBalance(diamonds - selectedPkg.gemsCost)}
                </span>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="modal-action-row">
              <button
                type="button"
                onClick={() => setSelectedPkg(null)}
                className="btn-gold-outline cursor-pointer transition-[transform,filter] active:scale-[0.98]"
              >
                {t("gemsStore.confirm.cancel")}
              </button>
              <button
                type="button"
                onClick={handleConfirmExchange}
                disabled={isRedeeming}
                className="button-dark-purple cursor-pointer transition-[transform,filter] active:scale-[0.98] disabled:opacity-60"
              >
                {isRedeeming ? t("gemsStore.confirm.processing") : t("gemsStore.confirm.confirm")}
              </button>
            </div>
          </div>
        </div>
      )}

    </>
  );
}
