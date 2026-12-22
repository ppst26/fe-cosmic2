"use client";

import { usePathname } from "@/lib/i18n/navigation";
import { useMemberDialog } from "@/app/hooks/useMemberDialog";

import { useMemberPreview } from "@/app/hooks/api/memberPreview";
import { limits, redeem, redemptionBlock, storePreview } from "@/lib/api/memberPreview";
import React, { useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Calendar, Clock, ChevronDown, ChevronUp, Info, X } from "lucide-react";
import { ResourceGate } from "@/app/components/ui/ResourceGate";
import { useGemsStore } from "@/app/hooks/api/member";
import { redeemGemsPackage, type GemsStoreData } from "@/lib/api/gemsStore";
import { useToastOptional } from "@/context/ToastContext";
import { useRequireAuthAction } from "@/app/hooks/useRequireAuthAction";
import type { GemsStorePackage } from "@/app/types/reward";
import { formatGemsBalance } from "@/lib/format";
import { useT } from "@/lib/i18n/I18nProvider";
import { useFormat } from "@/lib/i18n/useFormat";

/** แสดงเฉพาะแพ็กเกจแลกเครดิตไม่เกินค่านี้ */
const MAX_DISPLAY_CREDITS = 1000;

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
      <Image src={src} alt="" fill sizes="56px" className="object-contain object-center" />
    </span>
  );
}
/** ใน hub modal ส่ง dialog ผ่าน portal ไป body เพื่อให้อยู่เหนือ overlay (z-[85]) และไม่ติด stacking context */
function renderDialogLayer(embedded: boolean, node: React.ReactNode) {
  return embedded && typeof document !== "undefined" ? createPortal(node, document.body) : node;
}

export function GemsStorePageContent({ embedded = false }: { embedded?: boolean }) {
  const t = useT("rewards");
  const gemsStore = useGemsStore();

  return (
    <ResourceGate resource={gemsStore} loadingLabel={t("gemsStore.loading")} errorTitle={t("gemsStore.loadError")}>
      {(data) => <GemsStoreView store={data} embedded={embedded} />}
    </ResourceGate>
  );
}

/** เนื้อหาหลังโหลดเสร็จ — ยอดเพชรเริ่มจาก API แล้วหักในเครื่องหลังแลก (เหมือน glass) */
function GemsStoreView({ store: source, embedded }: { store: GemsStoreData; embedded: boolean }) {
  const t = useT("rewards");
  const fmt = useFormat();
  const memberLayout = usePathname() !== "/";
  const { feature, en, data, update } = useMemberPreview();
  const store = feature ? storePreview(source, en) : source;
  const [legacyBalance, setDiamonds] = useState<number>(store.balance);
  const diamonds = feature ? data.gems : legacyBalance;
  const { dailyUsed: dailyCount, dailyLimit, weeklyUsed: weeklyCount, weeklyLimit } = feature ? { ...data, dailyLimit: limits.daily, weeklyLimit: limits.weekly } : store.quota;
  const [selectedPkg, setSelectedPkg] = useState<GemsStorePackage | null>(null);
  const [redeemedPkg, setRedeemedPkg] = useState<GemsStorePackage | null>(null);
  const [isRedeeming, setIsRedeeming] = useState(false);
  const { showToast } = useToastOptional();
  const { requireAuth } = useRequireAuthAction();
  const confirmPanel = useMemberDialog(!!selectedPkg, () => { if (!isRedeeming) setSelectedPkg(null); });
  const successPanel = useMemberDialog(!!redeemedPkg, () => setRedeemedPkg(null));
  const [isTermsOpen, setIsTermsOpen] = useState(memberLayout);

  const handleOpenConfirm = (pkg: GemsStorePackage) => {
    if (!requireAuth()) return;
    if (diamonds < pkg.gemsCost) return;
    setSelectedPkg(pkg);
  };

  const handleConfirmExchange = async () => {
    if (isRedeeming || !selectedPkg || diamonds < selectedPkg.gemsCost || (feature && redemptionBlock(data, selectedPkg.gemsCost))) return;
    setIsRedeeming(true);
    try {
      const res = await redeemGemsPackage({
        packageId: selectedPkg.id,
        gemsCost: selectedPkg.gemsCost,
        credits: selectedPkg.credits,
      });
      if (!res.ok) {
        showToast(res.error, "error");
        return;
      }
      if (feature) await update(state => redeem(state, selectedPkg.gemsCost), "store");
      else setDiamonds((prev) => prev - selectedPkg.gemsCost);
      setSelectedPkg(null);
      setRedeemedPkg(selectedPkg);
    } finally {
      setIsRedeeming(false);
    }
  };

  return (
    <>
        {memberLayout ? <aside aria-label={t("gemsStore.summary.balanceLabel")} className="mb-4 flex min-h-[168px] flex-col items-center justify-center gap-1 text-center sm:min-h-[196px]">
          <DiamondGemIcon boxClassName="relative size-[68px] sm:size-[76px]" sizes="76px" />
          <strong className="text-3xl font-bold tabular-nums">{formatGemsBalance(diamonds)}</strong>
          <p className="text-sm">{t("gemsStore.summary.balanceLabel")}</p>
          <div className="mt-2 flex flex-wrap justify-center gap-4 text-sm text-[var(--text-secondary)]">
            <span className="inline-flex items-center gap-1"><Calendar size={15}/>{t("gemsStore.summary.today")} {dailyCount}/{dailyLimit}</span>
            <span className="inline-flex items-center gap-1"><Clock size={15}/>{t("gemsStore.summary.thisWeek")} {weeklyCount}/{weeklyLimit}</span>
          </div>
        </aside> : (
        <div className="rounded-[22px] surface-tab p-4 sm:p-5 mt-2 mb-5">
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
              <span className="font-bold text-white font-mono bg-[var(--bg-surface-2)] px-2 py-0.5 rounded-md">
                {dailyCount} / {dailyLimit}
              </span>
            </div>

            {/* Weekly Quota */}
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-icon-accent" />
              <span className="text-zinc-300">{t("gemsStore.summary.thisWeek")}</span>
              <span className="font-bold text-white font-mono bg-[var(--bg-surface-2)] px-2 py-0.5 rounded-md">
                {weeklyCount} / {weeklyLimit}
              </span>
            </div>
          </div>

          {!feature && (
          <div className="mt-3 pt-2.5 border-t border-white/[0.04] text-[11px] text-zinc-400 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>{store.resetNotice}</span>
            <span>•</span>
            <span className="text-meta-gold font-bold">{store.rateLabel}</span>
          </div>)}
        </div>)}

        {/* 4. Section Title: แลกเครดิต */}
        <div className="flex items-center justify-between mb-3 px-1">
          <div className="flex items-center gap-2">
            <h2 className="text-base sm:text-lg font-black text-white tracking-wide">
              {t("gemsStore.redeemHeading")}
            </h2>
          </div>
        </div>

        <div className={memberLayout ? "mb-5 grid grid-cols-5 gap-1 sm:grid-cols-4 sm:gap-3" : "grid grid-cols-3 gap-2 sm:gap-2.5 mb-5 select-none"}>
          {store.packages.filter((pkg) => pkg.credits <= MAX_DISPLAY_CREDITS).map((pkg) => {
            const block = feature ? redemptionBlock(data, pkg.gemsCost) : null;
            const canAfford = !block && diamonds >= pkg.gemsCost;

            return (
              <div
                key={pkg.id}
                className={memberLayout ? "surface-tab flex min-h-[133px] min-w-0 flex-col items-center justify-between rounded-[var(--radius-card)] p-1 text-center sm:min-h-[206px] sm:p-2.5" : "relative rounded-2xl surface-tab p-2 sm:p-2.5 flex flex-col items-center justify-between text-center transition-all "}
              >
                {memberLayout && <h3 className="mt-2 text-[9px]! leading-tight font-bold sm:text-sm!">{fmt.credits(pkg.credits)}</h3>}
                {/* ภาพเครดิตตามระดับยอด (coins1 น้อย → coins4 มาก) */}
                <div className="my-0.5 flex min-h-[2.5rem] items-center justify-center sm:min-h-[2.75rem]">
                  <CoinPackArt
                    src={pkg.coinSrc}
                    boxClassName={memberLayout ? "relative size-9 sm:size-20" : "relative h-10 w-10 shrink-0 sm:h-11 sm:w-11"}
                  />
                </div>

                {/* Credit Title */}
                <div className="mt-0.5 w-full min-w-0">
                  {!memberLayout && <h3 className="text-[9px] sm:text-[11px] font-black text-white leading-tight">
                    {fmt.credits(pkg.credits)}
                  </h3>}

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
                      aria-label={feature && block === "balance" ? en ? "Not enough gems" : "เพชรไม่เพียงพอ" : undefined}
                      className="w-full h-7 sm:h-8 rounded-lg bg-[var(--bg-surface-2)] text-zinc-500 text-[10px] sm:text-xs font-extrabold cursor-not-allowed border-0 flex items-center justify-center px-0.5"
                    >
                      {!feature ? t("gemsStore.notEnoughShort") : block === "balance"
                        ? <><span className="sm:hidden">{en ? "Low" : "ไม่พอ"}</span><span className="hidden sm:block">{en ? "Not enough gems" : "เพชรไม่เพียงพอ"}</span></>
                        : (en ? "Limit" : "ครบสิทธิ์")}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {memberLayout ? <section className="space-y-2 py-1 text-sm">
          <h2 className="text-sm! font-semibold">{t("gemsStore.termsTitle")}</h2>
          <ul className="list-disc space-y-2 pl-5 text-[var(--text-secondary)]">
            {store.terms.map(line => <li key={line}>{line}</li>)}
          </ul>
        </section> : (
        <div className="rounded-[20px] surface-tab overflow-hidden my-3">
          <button
            type="button"
            onClick={() => setIsTermsOpen(!isTermsOpen)}
            className="w-full flex items-center justify-between p-4 text-left cursor-pointer hover:bg-white/[0.02] transition-colors border-0 bg-transparent"
          >
            <div className="flex items-center gap-2.5">
              <Info className="w-5 h-5 text-zinc-400" aria-hidden="true" />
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
        </div>)}
      {/* 8. Exchange Success Modal */}
      {redeemedPkg && renderDialogLayer(embedded, (
        <div
          className={`fixed inset-0 ${"z-[100]"} flex items-center justify-center p-4 bg-black/80 animate-fade-in select-none`}
          ref={successPanel}
          role="dialog"
          aria-modal="true"
          aria-labelledby="gems-success-title"
        >
          <div className="m-dialog-panel relative w-full max-w-[340px] rounded-[24px] p-6 text-center text-white animate-scale-up">
            <CoinPackArt src={redeemedPkg.coinSrc} boxClassName="relative mx-auto mb-3 block h-20 w-20" />
            <h3 id="gems-success-title" className="text-lg font-black text-white">{t("gemsStore.confirm.successTitle")}</h3>
            <p className="mt-1 text-xs text-zinc-400">{t("gemsStore.confirm.success", { amount: formatCreditAmount(redeemedPkg.credits) })}</p>
            <div className="my-3 rounded-[var(--radius-card)] dialog-surface p-3">
              <span className="font-mono text-2xl font-black text-display-accent">+{formatCreditAmount(redeemedPkg.credits)}</span>
            </div>
            <button
              type="button"
              onClick={() => setRedeemedPkg(null)}
              className="button-dark-purple mt-2 h-11 w-full cursor-pointer text-sm font-extrabold active:scale-[0.98]"
            >
              {t("actions.ok")}
            </button>
          </div>
        </div>
      ))}

      {/* 7. Exchange Confirmation Modal */}
      {selectedPkg && renderDialogLayer(embedded, (
        <div className={`fixed inset-0 ${"z-[100]"} flex items-center justify-center p-4 bg-black/80 animate-fade-in select-none`}>
          <div ref={confirmPanel} role="dialog" aria-modal="true" aria-labelledby="exchange-confirm-title" className="m-dialog-panel relative w-full max-w-[360px] rounded-[24px] p-5 text-white sm:p-6 animate-scale-up">
            {/* Close Button */}
            <button
              type="button"
              onClick={() => !isRedeeming && setSelectedPkg(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[var(--bg-surface-2)] hover:bg-[var(--surface-4)] text-zinc-400 hover:text-white flex items-center justify-center border-0 cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header */}
            <div className="text-center pb-3">
              <CoinPackArt src={selectedPkg.coinSrc} boxClassName="relative mx-auto mb-2 block h-16 w-16 sm:h-20 sm:w-20" />
              <h3 id="exchange-confirm-title" className="text-lg font-black text-white">{t("gemsStore.confirm.title", { amount: formatCreditAmount(selectedPkg.credits) })}</h3>
              <p className="text-xs text-zinc-400 mt-0.5">
                {t("gemsStore.confirm.subtitle", {
                  gems: formatGemsBalance(selectedPkg.gemsCost),
                  credits: formatCreditAmount(selectedPkg.credits),
                })}
              </p>
            </div>

            {/* Details Box */}
            <div className="my-3 p-3.5 rounded-2xl dialog-surface border-0 space-y-2.5 text-xs sm:text-[13px]">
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
      ))}

    </>
  );
}
