"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { useActivities } from "@/app/hooks/api/member";
import { ResourceGate } from "@/app/components/ui/ResourceGate";
import { ACTIVITY_HUB_CATEGORY_TABS } from "@/app/data/activitiesHubMockData";
import type {
  ActivityHubCategoryTab,
  ActivityHubItem,
  ActivityThumbTone,
  ActivityTierRow,
} from "@/app/types/activities";
import { formatActivityNumber } from "@/lib/format";
import { valueClass } from "@/lib/semanticValue";
import { useT } from "@/lib/i18n/I18nProvider";
import { useFormat } from "@/lib/i18n/useFormat";

const TONE_GRADIENT: Record<ActivityThumbTone, string> = {
  turn: "linear-gradient(135deg, #7f1d1d 0%, #450a0a 55%, #1c1917 100%)",
  "xl-win": "linear-gradient(135deg, #6d28d9 0%, #312e81 100%)",
  "check-in": "linear-gradient(135deg, #1d4ed8 0%, #312e81 100%)",
  football: "linear-gradient(135deg, #166534 0%, #14532d 100%)",
  mascot: "linear-gradient(135deg, #db2777 0%, #831843 100%)",
  cashback: "linear-gradient(135deg, #b45309 0%, #78350f 100%)",
};

/** เนื้อหาหน้า /event — รายการกิจกรรมจาก useActivities · กดเปิดรายละเอียด */
export function ActivitiesHubPageContent() {
  const t = useT("rewards");
  const activities = useActivities();
  const [selected, setSelected] = useState<ActivityHubItem | null>(null);

  return (
    <div className="mx-auto w-full max-w-4xl">
      <ResourceGate
        resource={activities}
        loadingLabel={t("activities.loading")}
        errorTitle={t("activities.loadError")}
      >
        {(items) => (
          <ul className="space-y-3.5 sm:space-y-4" aria-label={t("activities.listAria")}>
            {items.map((item) => {
              const closed = Boolean(item.statusOverlay);
              return (
                <li
                  key={item.id}
                  className="group rounded-[20px] bg-[var(--bg-surface)] p-3 sm:p-4 border-0 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.45)] hover:bg-[var(--bg-surface)] transition-all flex items-center gap-3.5 sm:gap-5"
                >
                  <div
                    className="relative w-[130px] sm:w-[150px] aspect-square rounded-2xl overflow-hidden shrink-0 bg-[var(--bg-nav)]"
                    style={{ background: TONE_GRADIENT[item.thumbTone] }}
                  >
                    {item.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        loading="lazy"
                        className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                          closed ? "grayscale opacity-50 brightness-75" : ""
                        }`}
                      />
                    ) : null}
                    {item.statusOverlay ? (
                      <div className="absolute inset-0 flex items-center justify-center p-2 z-10 pointer-events-none">
                        <span className="px-2.5 py-1 rounded-full bg-gradient-to-r from-red-600 to-rose-700 text-white font-extrabold text-[10px] sm:text-xs shadow-[0_4px_12px_rgba(220,38,38,0.5)] text-center whitespace-nowrap">
                          {item.statusOverlay}
                        </span>
                      </div>
                    ) : null}
                  </div>

                  <div className="flex-1 flex flex-col justify-between py-0.5 min-w-0">
                    <div>
                      <h2 className="text-white font-black text-base sm:text-lg lg:text-xl leading-tight line-clamp-1 group-hover:text-white transition-colors">
                        {item.title}
                      </h2>
                      {item.listMeta ? (
                        <p className="text-xs sm:text-[13.5px] text-zinc-400 font-medium mt-1.5">{item.listMeta}</p>
                      ) : null}
                    </div>
                    <div className="mt-3.5">
                      <button
                        type="button"
                        onClick={() => setSelected(item)}
                        className="h-9 sm:h-10 px-5 sm:px-6 rounded-xl font-extrabold text-xs sm:text-sm active:scale-95 transition-all cursor-pointer border-0 flex items-center justify-center button-dark-purple"
                      >
                        {t("activities.viewDetails")}
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </ResourceGate>

      {selected ? <ActivityDetailModal item={selected} onClose={() => setSelected(null)} /> : null}
    </div>
  );
}

function ActivityDetailModal({ item, onClose }: { item: ActivityHubItem; onClose: () => void }) {
  const t = useT("rewards");
  const [category, setCategory] = useState<ActivityHubCategoryTab>(item.categoryTabs?.[0] ?? "slots");
  const tiers = item.detailKind === "turn-tier" ? (item.tiersByCategory?.[category] ?? []) : [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 animate-fade-in">
      <div className="m-dialog-panel relative w-full max-w-md max-h-[90vh] overflow-y-auto rounded-[24px] border-0 p-5 text-white sm:p-6">
        <button
          type="button"
          onClick={onClose}
          aria-label={t("activities.closeDetail")}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[var(--bg-surface-2)] hover:bg-[var(--surface-4)] text-zinc-300 hover:text-white flex items-center justify-center border-0 cursor-pointer transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="pb-3.5 border-b border-white/[0.08] pr-10">
          <h3 className="text-base sm:text-lg font-black text-white">{item.title}</h3>
        </div>

        <div className="py-4 space-y-3.5 text-xs sm:text-[13px]">
          {item.detailKind === "turn-tier" && item.categoryTabs ? (
            <div
              className="inline-flex p-1 rounded-xl bg-[var(--bg-surface)]"
              role="tablist"
              aria-label={t("activities.categoryTabsAria")}
            >
              {ACTIVITY_HUB_CATEGORY_TABS.filter((tab) => item.categoryTabs?.includes(tab.id)).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={category === tab.id}
                  onClick={() => setCategory(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border-0 ${
                    category === tab.id ? "bg-purple-600 text-[#0d141d] shadow-sm" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {t(tab.labelKey)}
                </button>
              ))}
            </div>
          ) : null}

          {item.detailKind === "turn-tier" && item.progress ? (
            <>
              <ProgressCard progress={item.progress} />
              <TierTable rows={tiers} />
            </>
          ) : (
            <InfoDetail item={item} />
          )}

          {item.rules && item.rules.length > 0 ? (
            <div className="space-y-1.5 pt-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-zinc-400 font-bold text-xs uppercase tracking-wider">
                  {t("activities.rulesTitle")}
                </span>
                {item.period ? <span className="text-[11px] text-zinc-400">{item.period}</span> : null}
              </div>
              <ul className="space-y-1.5 text-zinc-300 text-xs">
                {item.rules.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 shrink-0" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={onClose}
            className="w-full h-11 rounded-xl bg-[var(--bg-surface-2)] hover:bg-[var(--surface-4)] text-zinc-300 font-extrabold text-sm border-0 cursor-pointer transition-colors"
          >
            {t("actions.close")}
          </button>
        </div>
      </div>
    </div>
  );
}

function ProgressCard({ progress }: { progress: NonNullable<ActivityHubItem["progress"]> }) {
  const t = useT("rewards");
  const fmt = useFormat();
  const pct = progress.bonusCap > 0 ? Math.min(100, (progress.bonusEarned / progress.bonusCap) * 100) : 0;
  return (
    <section className="rounded-xl bg-[var(--bg-surface)] p-3.5 border border-white/[0.04]">
      <h4 className="text-center text-sm font-extrabold text-white">{t("activities.progress.title")}</h4>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <div>
          <p className="text-xs text-zinc-400">{t("activities.progress.current")}</p>
          <p className={valueClass("emphasis", "mt-0.5 text-sm")}>{fmt.credits(progress.currentTurn)}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-zinc-400">{t("activities.progress.rank1Target")}</p>
          <p className={valueClass("emphasis", "mt-0.5 text-sm")}>{fmt.credits(progress.rank1Target)}</p>
        </div>
      </div>
      <div className="mt-3">
        <div className="h-2 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-purple-500" style={{ width: `${pct}%` }} />
        </div>
        <p className={valueClass("neutral", "mt-1 text-center text-xs")}>
          {t("activities.progress.rewardCount", {
            earned: formatActivityNumber(progress.bonusEarned),
            cap: formatActivityNumber(progress.bonusCap),
          })}
        </p>
      </div>
    </section>
  );
}

function TierTable({ rows }: { rows: ActivityTierRow[] }) {
  const t = useT("rewards");
  return (
    <div className="overflow-x-auto rounded-xl bg-[var(--bg-surface)] border border-white/[0.04]">
      <table className="w-full min-w-[360px] border-collapse text-left text-xs">
        <thead>
          <tr className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
            <th scope="col" className="px-2 py-2">{t("activities.tiers.rank")}</th>
            <th scope="col" className="px-2 py-2">{t("activities.tiers.turn")}</th>
            <th scope="col" className="px-2 py-2 text-center">{t("activities.tiers.bonus")}</th>
            <th scope="col" className="px-2 py-2 text-right">{t("activities.tiers.claim")}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.rank} className="border-t border-white/[0.06]">
              <td className="px-2 py-2.5 font-bold tabular-nums text-white">{row.rank}</td>
              <td className="px-2 py-2.5 tabular-nums text-zinc-300">{formatActivityNumber(row.turnRequired)}</td>
              <td className={valueClass("reward", "px-2 py-2.5 text-center")}>{formatActivityNumber(row.bonus)}</td>
              <td className="px-2 py-2.5 text-right">
                {row.claimState === "claimable" ? (
                  <button
                    type="button"
                    className="button-dark-purple rounded-lg px-3 py-1.5 text-xs font-extrabold border-0 cursor-pointer"
                  >
                    {t("actions.claim")}
                  </button>
                ) : row.claimState === "claimed" ? (
                  <span className={valueClass("success", "text-xs font-bold")}>{t("status.claimed")}</span>
                ) : (
                  <span className="text-xs text-zinc-500">{t("activities.tiers.notEligible")}</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function InfoDetail({ item }: { item: ActivityHubItem }) {
  const bullets = item.infoBullets ?? [];
  if (!item.infoSummary && bullets.length === 0) return null;
  return (
    <div className="space-y-2.5 text-zinc-300 leading-relaxed">
      {item.infoSummary ? <p className="font-medium">{item.infoSummary}</p> : null}
      {bullets.length > 0 ? (
        <ul className="space-y-1.5">
          {bullets.map((line) => (
            <li key={line} className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 shrink-0" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
