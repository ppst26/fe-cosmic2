"use client";

import { useMemberSlips } from "@/app/hooks/api/pendingSlipRange";
import { selectMemberSlips } from "@/lib/lottery/memberSlips";
import { useLocale } from "@/lib/i18n/navigation";
import React, { useState } from "react";
import { useUrlParams } from "@/app/hooks/useUrlParams";
import { lotteryPlayMarketMeta } from "@/lib/lottery/resolvePlayRound";
import { SLIP_HISTORY_DAYS } from "@/lib/lottery/slipFilters";
import {
  SLIP_RANGE_IDS,
  parseDateOnly,
  resolveSlipRange,
  type SlipRangeId,
} from "@/lib/lottery/slipRange";
import { cn } from "@/lib/utils";
import { LotteryToolbar } from "./LotteryToolbar";
import { COSMIC_CHOICE_BTN } from "../ui/cosmicButtonClasses";
import { ResourceGate } from "../ui/ResourceGate";
import { EmptyState } from "../ui/StatusState";
import { TabPanelTransition } from "../ui/TabPanelTransition";
import { LotteryDatePicker } from "./LotteryDatePicker";
import { LotterySlipCard } from "./LotterySlipCard";
import { formatBaht } from "./lotteryUtils";
import { useLotteryI18n } from "./useLotteryI18n";


const DEFAULTS = { tab: "pending", market: "", result: "", range: "30d", from: "", to: "" } as const;
type ParamKey = keyof typeof DEFAULTS;

const TAB_ORDER = ["pending", "history", "all"] as const;
const RESULTS = ["won", "lost"] as const;
const PAGE_SIZE = 20;
function sanitize(key: ParamKey, raw: string): string {
  switch (key) {
    case "tab":
      return raw === "history" || raw === "all" ? raw : "pending";
    case "market":
      return [...new Set(raw.split(",").filter(value => /^[a-z0-9-]{1,40}$/.test(value)))].join(",");
    case "result":
      return (RESULTS as readonly string[]).includes(raw) ? raw : "";
    case "range":
      return (SLIP_RANGE_IDS as readonly string[]).includes(raw) ? raw : DEFAULTS.range;
    case "from":
    case "to":
      return parseDateOnly(raw) ? raw : "";
  }
}

export function LotterySlipsPageContent() {
  const { t, shortDate } = useLotteryI18n();
  const [params, setParams] = useUrlParams<ParamKey>(DEFAULTS, sanitize);
  const [now] = useState(() => new Date());

  const en = useLocale() === "en";
  const scope = params.tab;
  const range = params.range as SlipRangeId;
  const result = scope === "pending" ? "" : params.result;
  const markets = params.market.split(",").filter(Boolean);
  const first = useMemberSlips();
  const { rows, counts, options, summary } = selectMemberSlips(
    first.data ?? [], scope, markets, result, resolveSlipRange(range, params.from, params.to, now),
  );
  const signature = JSON.stringify(params);
  const [page, setPage] = useState({ signature, limit: PAGE_SIZE });
  const limit = page.signature === signature ? page.limit : PAGE_SIZE;
  const slips = rows.slice(0, limit);
  const tabs = [
    { id: "pending", label: (en ? "Pending " : "รอผลออก ") + counts[0] },
    { id: "history", label: (en ? "Settled " : "ออกผลแล้ว ") + counts[1] },
    { id: "all", label: (en ? "All " : "ทั้งหมด ") + counts[2] },
  ];

  const customFrom = parseDateOnly(params.from) ?? now;
  const filtersActive =
    Boolean(params.market) || Boolean(result) || range !== DEFAULTS.range;
  const clearFilters = () => setParams({ market: "", result: "", range: DEFAULTS.range, from: "", to: "" });

  return (
    <div className="mx-auto flex w-full flex-col gap-3 pt-2">
      <LotteryToolbar active="slips"/>
      <div className="flex items-center justify-end gap-2 text-sm">
        <h1 className="mr-auto text-xl font-bold">{en ? "Slips" : "โพยหวย"}</h1>
        {filtersActive && <button type="button" onClick={clearFilters}>{en ? "Clear search" : "ล้างการค้นหา"}</button>}
        <div className="flex w-44 max-w-full">
          <LotteryDatePicker value={range === "custom" ? params.from : undefined}
            label={range === "custom" ? shortDate(customFrom.toISOString(), false) : en ? "Choose date" : "เลือกวันที่"}
            clear={clearFilters}
            onSelect={iso=>setParams({range:"custom",from:iso,to:iso})}/>
        </div>
        {range !== DEFAULTS.range && <button type="button" aria-label={en ? "Clear date" : "ล้างวันที่"}
          onClick={() => setParams({ range: DEFAULTS.range, from: "", to: "" })}>×</button>}
      </div>
      <div className="lotto-tabs" role="group" aria-label={t("slips.tabs.aria")}>
        {tabs.map(({id,label})=><button key={id} aria-pressed={scope===id}
          onClick={()=>setParams({tab:id,result:""})}>{label}</button>)}
      </div>

      <div className="lotto-pills" role="group" aria-label={t("slips.filters.aria")}>
        {scope !== "pending" && RESULTS.map(id => (
          <button key={id} type="button" aria-pressed={result === id}
            className="shrink-0"
            onClick={() => setParams({ result: result === id ? "" : id })}>
            {t(`slips.status.${id}`)}
          </button>
        ))}
        {options.map(id => {
          const active = markets.includes(id);
          return <button key={id} type="button" aria-pressed={active}
            className="shrink-0"
            onClick={() => setParams({ market: (active ? markets.filter(m => m !== id) : [...markets, id]).join(",") })}>
            {t(lotteryPlayMarketMeta(id).titleKey)}
          </button>;
        })}
      </div>

      <TabPanelTransition tabKey={scope} order={TAB_ORDER}>
        <ResourceGate resource={first} loadingLabel={t("slips.loading")} errorTitle={t("slips.loadError")}>
          {() => (
            <div className="flex flex-col gap-3">
              {summary.count > 0 && <dl aria-live="polite" className="lotto-split">
                <div><dt>{en ? "Slips" : "จำนวนโพย"}</dt><dd className="text-lg font-bold">{summary.count}</dd></div>
                <div><dt>{en ? "Total stake" : "ยอดแทงรวม"}</dt><dd className="text-lg font-bold">{formatBaht(summary.totalStake)}</dd></div>
              </dl>}

              {slips.length === 0 ? (
                filtersActive ? (
                  <EmptyState
                    variant="card"
                    title={t("slips.emptyFiltered")}
                    primaryAction={{ label: t("slips.clearFilters"), onClick: clearFilters }}
                  />
                ) : scope === "pending" ? (
                  <EmptyState
                    variant="card"
                    title={t("slips.emptyPending.title")}
                    description={t("slips.emptyPending.description")}
                    primaryAction={{ label: t("slips.goPlay"), href: "/lottery" }}
                  />
                ) : (
                  <EmptyState
                    variant="card"
                    title={t("slips.emptyHistory.title")}
                    description={t("slips.emptyHistory.description", { days: SLIP_HISTORY_DAYS })}
                  />
                )
              ) : (
                <ul className="lottery-slips-list lotto-box m-0 grid list-none gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {slips.map((slip) => (
                    <li key={slip.id}>
                      <LotterySlipCard slip={slip} now={now} />
                    </li>
                  ))}
                </ul>
              )}

              {limit < rows.length && (
                <button type="button" className={cn(COSMIC_CHOICE_BTN, "min-h-11 text-sm")}
                  onClick={() => setPage({ signature, limit: limit + PAGE_SIZE })}>
                  {t("slips.loadMore")}
                </button>
              )}
            </div>
          )}
        </ResourceGate>
      </TabPanelTransition>

    </div>
  );
}
