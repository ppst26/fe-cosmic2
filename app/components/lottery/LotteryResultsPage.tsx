"use client";

import { LotteryToolbar } from "./LotteryToolbar";
import Link from "@/lib/i18n/navigation";
import { useUrlSearchParams } from "@/app/hooks/useUrlSearchParams";
import { memberMarkets, memberRounds } from "@/lib/lottery/memberMarkets";
import { isMockMode } from "@/lib/api/mock";
import React, { useMemo, useState } from "react";
import { CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { LotteryDatePicker } from "./LotteryDatePicker";
import { lotteryResultsDateBounds } from "@/app/data/lotteryResultsMockData";
import { useLotteryResults } from "@/app/hooks/api/lottery";
import { EmptyState, LoadingState } from "@/app/components/ui/StatusState";
import type {
  LotteryDrawResult,
  LotteryMessageKey,
  LotteryResultFigureId,
  LotteryYikiResults,
} from "@/app/types/lottery";
import { bangkokToday, isIsoDate, shiftIsoDate } from "@/lib/lottery/resultDates";
import { cn } from "@/lib/utils";
import { LotteryMarketIcon } from "./LotteryMarketIcon";
import { useLotteryI18n } from "./useLotteryI18n";

const FIGURE_LABEL: Record<LotteryResultFigureId, LotteryMessageKey> = {
  first: "resultsPage.fig.first",
  drawn: "resultsPage.fig.drawn",
  top3: "resultsPage.fig.top3",
  top2: "resultsPage.fig.top2",
  bottom2: "resultsPage.fig.bottom2",
  front3: "resultsPage.fig.front3",
  back3: "resultsPage.fig.back3",
};

function StatusChip({ done, time }: { done: boolean; time: string }) {
  const { t } = useLotteryI18n();
  const Icon = done ? CheckCircle2 : Clock;
  return (
    <span className={cn("lottery-result-status", done ? "lottery-result-status--done" : "lottery-result-status--wait")}>
      <Icon size={14} aria-hidden="true" />
      {done ? t("resultsPage.doneAt", { time }) : t("resultsPage.waitAt", { time })}
    </span>
  );
}

/** ช่องตัวเลขหนึ่งช่อง — ยังไม่ออกผลแสดงขีด */
function Figure({ labelKey, value, digits, wide }: { labelKey: LotteryMessageKey; value: string | null; digits: number; wide?: boolean }) {
  const { t } = useLotteryI18n();
  return (
    <div className={cn("lottery-result-figure", wide && "lottery-result-figure--wide")}>
      <span className="lottery-result-figure__label">{t(labelKey)}</span>
      <b className={cn("lottery-result-figure__value tabular-nums", value === null && "is-pending")}>
        {value ?? "–".repeat(digits)}
      </b>
    </div>
  );
}

function DrawCard({ draw }: { draw: LotteryDrawResult }) {
  const { t } = useLotteryI18n();
  return (
    <article className="lottery-result-card">
      <header className="lottery-result-card__head">
        <LotteryMarketIcon marketSlug={draw.marketSlug} size="sm" fallbackLabel={draw.flagLabel} fallbackTone={draw.flagTone} />
        <div className="min-w-0 flex-1">
          <h3 className="lottery-result-card__name">{t(draw.titleKey)}</h3>
        </div>
      </header>
      <StatusChip done={draw.status === "done"} time={draw.drawTime} />
      <div className="lottery-result-card__grid">
        {draw.figures.map((figure) => (
          <Figure key={figure.id} labelKey={FIGURE_LABEL[figure.id]} value={figure.value} digits={figure.digits} wide={figure.wide} />
        ))}
      </div>
    </article>
  );
}

const YIKI_PREVIEW_ROUNDS = 10;

function YikiTable({item}:{item:LotteryYikiResults}) {
  const {t,locale} = useLotteryI18n();
  const en = locale === "en";
  const [expanded, setExpanded] = useState(false);
  const tableId = React.useId();
  const done = item.rounds.filter(r=>r.status==="done").sort((a,b)=>b.round-a.round);
  const visible = expanded ? done : done.slice(0, YIKI_PREVIEW_ROUNDS);
  return <article className="lotto-box">
    <div className="mb-3 flex items-center gap-2">
      <LotteryMarketIcon marketSlug={item.slug} size="sm"/>
      <strong>{t(item.titleKey)}</strong>
      <span className="ml-auto text-xs">{en ? "Drawn" : "ออกแล้ว"} {done.length} / {item.total} {en ? "rounds" : "รอบ"}</span>
    </div>
    <table id={tableId} className="lotto-rounds" aria-label={t(item.titleKey)}>
      <thead><tr>{(en ? ["Round","Time","Top 3","Bottom 2"] : ["รอบที่","เวลาออกผล","3 ตัวบน","2 ตัวล่าง"]).map(label=><th key={label}>{label}</th>)}</tr></thead>
      <tbody>{visible.map(r=><tr key={r.round}><th>{r.round}</th><td>{r.time}{!en && " น."}</td><td>{r.top3}</td><td>{r.bottom2}</td></tr>)}</tbody>
    </table>
    {done.length > YIKI_PREVIEW_ROUNDS && (
      <button type="button" className="lotto-round-toggle" aria-expanded={expanded} aria-controls={tableId}
        onClick={() => setExpanded(!expanded)}>
        {expanded ? t("resultsPage.showLess") : t("resultsPage.showAll", { count: done.length })}
        <ChevronDown size={16} aria-hidden="true" />
      </button>
    )}
    {!done.length && <p>{t("resultsPage.yikiEmpty")}</p>}
  </article>;
}

export function LotteryResultsPage() {
  const { t, locale } = useLotteryI18n();
  const bounds = useMemo(() => lotteryResultsDateBounds(), []);
  const [date, setDate] = useState(bounds.max);
  const [category, setCategory] = useState("all");
  const results = useLotteryResults(date);

  const isToday = date === bangkokToday();
  const dateLabel = useMemo(() => {
    const [y, m, d] = date.split("-").map(Number);
    const base = locale === "th" ? "th-TH-u-ca-buddhist" : `${locale}-u-ca-gregory`;
    return new Intl.DateTimeFormat(base, { weekday: "long", day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(
      new Date(Date.UTC(y, m - 1, d, 12)),
    );
  }, [date, locale]);
  const shortDateLabel = useMemo(() => {
    const [y, m, d] = date.split("-").map(Number);
    const base = locale === "th" ? "th-TH-u-ca-buddhist" : `${locale}-u-ca-gregory`;
    return new Intl.DateTimeFormat(base, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(
      new Date(Date.UTC(y, m - 1, d, 12)),
    );
  }, [date, locale]);

  const requested = useUrlSearchParams().get("productId");
  const product = requested && Object.hasOwn(memberMarkets, requested) ? requested : null;
  const en = locale === "en";
  const mock = isMockMode();
  const draws = (results.data?.draws ?? []).filter(draw =>
    (!mock || (Object.hasOwn(memberMarkets,draw.marketSlug) && (!isToday || !["baac","thai-government","malaysia","russia"].includes(draw.marketSlug)))) &&
    (!product || draw.marketSlug.replace(/-pm$/, "") === product)).map(draw => {
      if (!mock) return draw;
      const [,top,bottom] = memberMarkets[draw.marketSlug];
      const pending = isToday && ["germany","uk","dow-jones","egypt"].includes(draw.marketSlug);
      const times:Record<string,string> = { laos:"20:30", hanoi:"18:30" };
      return {...draw, drawTime:times[draw.marketSlug] ?? draw.drawTime, status:pending ? "pending" as const : "done" as const,
        figures:draw.figures.filter(f=>f.id!=="top2").map(f=>({...f,value:pending ? null : isToday && top ? (f.id==="top3" ? top : bottom ?? null) : f.value}))};
    });
  const rounds = results.data?.yiki ?? [];
  const yiki = (mock ? memberRounds(rounds,date,new Date(bangkokToday()+"T21:45:00+07:00")) : rounds)
    .filter(row=>!product || row.slug===product);
  const doneDraws = draws.filter(draw => draw.status === "done").length +
    yiki.reduce((sum, row) => sum + row.rounds.filter(round => round.status === "done").length, 0);
  const allDraws = draws.length + yiki.reduce((sum, row) => sum + row.total, 0);

  const goTo = (next: string) => {
    if (isIsoDate(next) && next >= bounds.min && next <= bounds.max) { setCategory("all"); setDate(next); }
  };

  const groups = [
    {id:"government",label:en?"Thai lottery":"หวยไทย"},
    {id:"foreign",label:en?"Foreign lottery":"หวยต่างประเทศ"},
    {id:"yiki",label:en?"Online lottery":"หวยออนไลน์"},
    {id:"foreign-stock",label:en?"Foreign stocks":"หวยหุ้นต่างประเทศ"},
    {id:"thai-stock",label:t("resultsPage.categories.thaiStock")},
  ].map(group=>{
    const list = draws.filter(d=>(["laos","hanoi"].includes(d.category) || d.marketSlug==="malaysia" ? "foreign" : d.category)===group.id);
    const online = group.id==="yiki";
    const count = online ? yiki.reduce((n,y)=>n+y.total,0) : list.length;
    const done = online ? doneDraws-draws.filter(d=>d.status==="done").length : list.filter(d=>d.status==="done").length;
    return {...group,list,count,done,online};
  }).filter(g=>g.count);
  const visible = groups.filter(g=>product || category==="all" || g.id===category);
  return (
    <div className="lottery-results flex min-w-0 flex-col gap-4 px-3 pt-3 lg:px-0 lg:pt-0">
      <div className="lotto-box">
      <header className="mb-3 flex flex-col gap-1">
        {isToday && <span className="self-end rounded-full bg-[var(--surface-4)] px-3 -mb-6 text-[var(--t-active)]">{t("resultsPage.today")}</span>}
        <span className="text-sm text-[var(--text-secondary)]">{t("resultsPage.dateLabel")}</span>
        <h1 className="m-0 text-xl md:text-3xl font-bold text-[var(--text-primary)]">{dateLabel}</h1>
        {results.data && <p className="text-sm text-[var(--text-secondary)] tabular-nums">
          <b className="text-[var(--success)]">{en ? "Drawn "+doneDraws+" of "+allDraws : "ออกผลแล้ว "+doneDraws+" จาก "+allDraws+" งวด"}</b> · {locale === "en" ? "Pending" : "รอผล"} {allDraws-doneDraws}
        </p>}
      </header>
      <section className="flex items-center gap-2" aria-label={t("resultsPage.pickDate")}>
        <button type="button" aria-label={t("resultsPage.prevDay")} disabled={date<=bounds.min}
          className="flex h-11 items-center gap-1 rounded-[var(--radius-control)] bg-[var(--bg-surface-2)] px-2 text-xs disabled:opacity-40"
          onClick={()=>goTo(shiftIsoDate(date,-1))}><ChevronLeft size={16}/>{t("resultsPage.prevDay")}</button>
        <span className="min-w-0 flex-1 truncate text-center text-sm font-semibold">{shortDateLabel}</span>
        <button type="button" aria-label={t("resultsPage.nextDay")} disabled={date>=bounds.max}
          className="flex h-11 items-center gap-1 rounded-[var(--radius-control)] bg-[var(--bg-surface-2)] px-2 text-xs disabled:opacity-40"
          onClick={()=>goTo(shiftIsoDate(date,1))}>{t("resultsPage.nextDay")}<ChevronRight size={16}/></button>
      </section>

      </div>
      <div className="lottery-filter-row">
        {product ? <Link className="lottery-result-chip" href="/lottery/results">{en ? "View all markets" : "ดูทุกหวย"}</Link> :
          <div className="lotto-pills" role="group" aria-label={t("resultsPage.filterAria")}>
            {[{id:"all",label:en?"All":"ทั้งหมด",count:allDraws},...groups].map(g=>
              <button key={g.id} aria-pressed={category===g.id} onClick={()=>setCategory(g.id)}>{g.label} {g.count}</button>)}
          </div>}
        <LotteryToolbar active="results">
          <LotteryDatePicker iconOnly bounds={bounds} value={date} label={t("resultsPage.pickDate")} onSelect={goTo} />
        </LotteryToolbar>
      </div>
      {!results.data ? (
        results.error ? (
          <EmptyState variant="card" title={t("resultsPage.loadError")} description="" />
        ) : (
          <LoadingState label={t("resultsPage.loading")} />
        )
      ) : (
        <>
          {!visible.length && <p className="lottery-results-empty">{t("resultsPage.empty")}</p>}
          {visible.map(g=><section className="space-y-3" key={g.id}>
            <div className="lotto-group"><h2>{g.label}</h2>
              <span>{en ? "Drawn " : "ออกแล้ว "}<b>{g.done}</b>{en ? " of " : " จาก "}{g.count}</span>
            </div>
            {g.online ? yiki.map(item=><YikiTable key={`${date}-${item.slug}`} item={item}/>) :
              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{g.list.map(draw=><DrawCard key={draw.id} draw={draw}/>)}</div>}
          </section>)}
        </>
      )}
    </div>
  );
}
