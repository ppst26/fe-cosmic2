"use client";

import { useEffect, useState } from "react";
import Link from "@/lib/i18n/navigation";
import { snapshotMarket, memberMarkets } from "@/lib/lottery/memberMarkets";
import { categoryOf, type Market } from "@/lib/lottery/hubFilters";
import { LotteryToolbar } from "./LotteryToolbar";
import { Search, ChartColumn, Zap } from "lucide-react";
import { LotteryMarketIcon } from "./LotteryMarketIcon";
import { useLotteryI18n } from "./useLotteryI18n";
import { Select, SelectContent, SelectTrigger, SelectItem, SelectValue } from "@/app/components/ui/select";

const categories = [
  ["all","ทั้งหมด","All"],["thai","หวยไทย","Thai lottery"],["foreign","หวยต่างประเทศ","Foreign lottery"],
  ["online","หวยออนไลน์","Online lottery"],["stocks","หวยหุ้นต่างประเทศ","Foreign stocks"],
];
const statuses = [
  ["all","ทั้งหมด","All"],["open","เปิดรับอยู่","Open"],["soon","ใกล้ปิดรับ","Closing soon"],["closed","ปิดรับ","Closed"],
];

export function MemberMarkets({ items }: { items: Market[] }) {
  const { t, locale } = useLotteryI18n();
  const en = locale === "en";
  const [query,setQuery] = useState("");
  const [category,setCategory] = useState("all");
  const [status,setStatus] = useState("all");
  const [now,setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()),1000);
    return () => window.clearInterval(timer);
  },[]);
  const rows = Object.keys(memberMarkets).flatMap(slug => {
    const item = items.find(candidate => candidate.href === "/lottery/" + slug);
    if (!item || !t(item.titleKey).toLowerCase().includes(query.trim().toLowerCase()) || (category !== "all" && categoryOf(item) !== category)) return [];
    return [{ item, slug, ...snapshotMarket(slug,now) }];
  });
  const matches = (seconds: number, filter: string) => filter === "all" || (filter === "open" ? seconds > 0
    : filter === "closed" ? !seconds : seconds > 0 && seconds <= 1800);
  return (
    <div className="lottery-hub flex min-w-0 flex-col gap-5">
      <LotteryToolbar>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="ml-auto max-w-[38%] truncate rounded-xl bg-[var(--bg-surface-2)] text-xs" aria-label={en ? "Category" : "หมวดหวย"}><SelectValue/></SelectTrigger>
          <SelectContent align="end" className="lotto-category-list">{categories.map(([id,thai,english])=><SelectItem value={id} key={id}>{en ? english : thai}</SelectItem>)}</SelectContent>
        </Select>
      </LotteryToolbar>
      <div>
        <label className="lotto-search">
          <Search size={17}/>
          <input type="search" value={query} onChange={e=>setQuery(e.target.value)}
            aria-label={en ? "Search lottery" : "ค้นหาหวย"} placeholder={en ? "Search markets" : "ค้นหาหวย เช่น ลาว, หุ้นไทย"}/>
        </label>
        <div role="group" aria-label={en ? "Market status" : "สถานะหวย"} className="lotto-pills mt-2">
          {statuses.map(([id,thai,english])=><button key={id} type="button" aria-pressed={status===id}
            onClick={() => setStatus(id)} className="shrink-0">
            {en ? english : thai} {rows.filter(row=>matches(row.seconds,id)).length}
          </button>)}
        </div>
      </div>
      {!rows.some(row=>matches(row.seconds,status)) && <p role="status">{en ? "No matching markets" : "ไม่พบหวย"}</p>}
      {categories.slice(1).map(([id,thai,english])=>{
        const group = rows.filter(row=>categoryOf(row.item)===id);
        const visible = group.filter(row=>matches(row.seconds,status));
        const count = group.filter(row=>row.seconds>0).length;
        if (!visible.length) return null;
        return <section className="space-y-3" key={id}>
          <div className="lotto-group">
            <h2>{en ? english : thai}</h2>
            <span><b>{count}</b>{en ? " open of " : " เปิดรับ จาก "}{group.length}</span>
          </div>
          <div className="lotto-grid">
            {visible.map(({item,slug,seconds,href,clock,time,top,bottom,daily,date,drawDate})=>{
              const short = (iso:string) => new Date(iso).toLocaleDateString(en ? "en-GB" : "th-TH",{day:"numeric",month:"short",timeZone:"UTC"});
              const latest = daily ? (en ? "Round " : "รอบที่ ") + (slug === "yiki-5" ? 185 : 61) : short(date);
              return <Link key={slug} href={href} className="lotto-market" data-state={!seconds ? "closed" : seconds <= 1800 ? "soon" : "open"}>
                <div className="flex items-center justify-between">
                  <LotteryMarketIcon size="sm" className="size-9" marketSlug={slug} fallbackLabel={"flagLabel" in item ? item.flagLabel : "YK"} fallbackTone={"flagTone" in item ? item.flagTone : "gold"}/>
                  <span className="lotto-badge" suppressHydrationWarning>{daily ? en ? "24h" : "24 ชม." : seconds ? clock : en ? "Closed" : "ปิดรับ"}</span>
                </div>
                <strong>{t(item.titleKey)}</strong>
                <div className="lotto-figures" data-empty={!top}>
                  <div>{top ? (en ? "Latest " : "ผลล่าสุด ") + latest : en ? "No recent result" : "ยังไม่มีผลล่าสุด"}</div>
                  <div>{en ? "Top 3" : "3 ตัวบน"}<b>{top ?? "–––"}</b></div>
                  <div>{en ? "Bottom 2" : "2 ตัวล่าง"}<b>{bottom ?? "––"}</b></div>
                </div>
                <span className="lotto-time">{daily ? en ? "Open all day" : "เปิดรับทั้งวัน" : seconds ? (en ? "Closes " : "ปิดรับ ")+(date !== drawDate ? short(drawDate)+" " : "")+time+(en ? "" : " น.") : en ? "Entries closed" : "ปิดรับแทงแล้ว"}</span>
                <span className="lotto-go">{seconds ? <><Zap size={16}/>{en ? "Play" : "แทงเลย"}</> : <><ChartColumn size={16}/>{en ? "View results" : "ดูผล"}</>}</span>
              </Link>;
            })}
          </div>
        </section>;
      })}
    </div>
  );
}
