import type { LotterySubmittedSlip } from "@/app/types/lotterySlip";
import { distinctMarkets, summarizeSlips } from "./slipFilters";

export function selectMemberSlips(records: LotterySubmittedSlip[], scope: string,
  markets: string[], result: string, range: { from?: string; to?: string }) {
  const start = range.from ? Date.parse(range.from) : -Infinity;
  const end = range.to ? Date.parse(range.to) : Infinity;
  const all = records.filter(row => {
    const time = Date.parse(row.purchasedAt);
    return time >= start && time <= end && (!markets.length || markets.includes(row.market));
  });
  const pending = all.filter(row => row.status === "submitted");
  const settled = all.filter(row => row.status === "won" || row.status === "lost");
  const selected = scope === "pending" ? pending : scope === "history" ? settled : all;
  const rows = selected.filter(row => !result || scope === "pending" || row.status === result)
    .sort((a,b) => Date.parse(b.purchasedAt) - Date.parse(a.purchasedAt));
  const order = ["thai-government","laos","yiki-5","yiki-15"];
  const options = distinctMarkets(records).sort((a,b)=>order.indexOf(a)-order.indexOf(b));
  return {
    rows, options, counts: [pending.length, settled.length, all.length],
    summary: summarizeSlips(rows, scope === "pending" ? "pending" : "history", options),
  };
}

// Only the bundled mock seed is expanded. Preserve member-created slips verbatim.
type PreviewSlip = LotterySubmittedSlip & { rejected?: boolean };
export function rejectedSlip(slip: LotterySubmittedSlip) {
  return (slip as PreviewSlip).rejected === true;
}

export function previewSlips(seed: LotterySubmittedSlip): PreviewSlip[] {
  if (!seed.reference.startsWith("LY-SEED-")) return [seed];
  if (seed.market === "yiki-30") return [{...seed,market:"laos",roundId:"seed-laos",continuePlayHref:"/lottery/laos"}];
  // Keep the two preview tickets pending even after the mock API settles the five-minute seed.
  if ((seed.market==="thai-government" && seed.lines[0]?.number==="284") ||
      (seed.market==="yiki-5" && seed.lines[0]?.number==="019")) {
    const five = seed.market==="yiki-5";
    const market = five ? "yiki-5" : "yiki-15";
    const lines = seed.lines.map((line,index)=>{
      const amount = five ? 150 : index ? 20 : 120;
      return {...line,amount,potentialWin:amount*line.payoutRate,won:undefined,payout:undefined};
    });
    const purchased = Date.parse(seed.purchasedAt) + (five ? 0 : 118*60000);
    return [{...seed,status:"submitted",settledAt:null,winLoss:null,market,roundId:"seed-"+market,continuePlayHref:"/lottery/"+market,lines,
      purchasedAt:new Date(purchased).toISOString(),drawAt:new Date(purchased+(five?2:47)*60000).toISOString(),
      totalStake:lines.reduce((sum,line)=>sum+line.amount,0)}];
  }
  if (seed.roundId !== "seed-yiki-15" ||
      seed.lines.length !== 2 || seed.lines[0].typeKey !== "two_top") return [seed];

  return ["56","19","72","48","63","07","32","43"].map((number, index) => {
    const rejected = index >= 6;
    const won = index === 2;
    const shift = (iso: string) => new Date(Date.parse(iso) - index * 86400000).toISOString();
    const lines = seed.lines.map((line, i) => ({
      ...line, number: i === 0 ? number : number[1],
      won: rejected ? undefined : won && i === 0,
      payout: rejected ? undefined : won && i === 0 ? line.potentialWin : 0,
    }));
    return {
      ...seed, lines, rejected,
      id: index ? "demo-" + index + "-" + seed.id : seed.id,
      shortId: index ? seed.shortId + "-" + index : seed.shortId,
      reference: index ? seed.reference + "-" + index : seed.reference,
      purchasedAt: shift(seed.purchasedAt), drawAt: shift(seed.drawAt),
      settledAt: shift(rejected ? seed.purchasedAt : seed.drawAt),
      status: rejected ? "void" : won ? "won" : "lost",
      winLoss: rejected ? 0 : (lines[0].payout ?? 0) - seed.totalStake,
    };
  });
}
