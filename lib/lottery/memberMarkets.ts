import { shiftIsoDate, bangkokToday, bangkokMinutes } from "./resultDates";
import type { LotteryYikiResults } from "@/app/types/lottery";

// Times and latest-result fixtures observed on the member hub, 22 Dec 2026 (Bangkok).
// An absent closing time means the product was not accepting entries.
export const memberMarkets: Record<string, [string?, string?, string?]> = {
  "thai-government": [], baac: [],
  laos: ["20:15","107","81"], hanoi: ["18:10","422","04"], malaysia: [],
  "yiki-5": [undefined,"568","58"], "yiki-15": [undefined,"146","83"],
  "dow-jones": [undefined,"983","20"], china: ["10:05","273","30"], "china-pm": ["13:30","137","66"],
  germany: ["22:10","697","09"], russia: [], korea: ["12:40","176","86"],
  nikkei: ["09:20","637","02"], "nikkei-pm": ["12:50","876","41"],
  uk: ["22:10","345","61"], "hong-kong": ["10:50","126","62"],
  "hong-kong-pm": ["14:50","480","16"], taiwan: ["12:00","069","31"],
  singapore: ["15:45","439","96"], india: ["16:30","782","58"], egypt: ["17:50","401","13"],
};

export function marketAt(slug: string, now: Date) {
  const [time, top, bottom] = memberMarkets[slug] ?? [];
  const date = bangkokToday(now);
  const closeAt = time ? date + "T" + time + ":00+07:00" : undefined;
  const seconds = closeAt ? Math.max(0, Math.ceil((Date.parse(closeAt) - now.getTime()) / 1000)) : 0;
  const round = slug + "-" + date.replaceAll("-", "");
  return {
    top, bottom, time, closeAt, seconds, round,
    clock: new Date(seconds * 1000).toISOString().slice(11,19),
    href: seconds > 0 ? "/lottery/" + slug + "/" + round + "?layout=classic"
      : "/lottery/results?productId=" + slug.replace(/-pm$/, ""),
  };
}

export function memberRounds(source: LotteryYikiResults[], date: string, now = new Date()) {
  return source.filter(item => item.slug in memberMarkets).map(item => {
    const total = item.slug === "yiki-5" ? 252 : 84;
    const today = date === bangkokToday(now);
    const cutoff = today ? bangkokMinutes(now) : Infinity;
    const samples: Record<number, string[]> = item.slug === "yiki-5"
      ? { 189:["291","34"],188:["024","18"],187:["821","33"],186:["827","36"],185:["568","58"],
          184:["671","61"],183:["199","00"],182:["039","10"] }
      : { 61:["146","83"] };
    const rounds = item.rounds.slice(0,total).map(row => {
      const minute = 360 + row.round * item.intervalMinutes;
      const time = new Date(minute * 60000).toISOString().slice(11,16);
      if (minute > cutoff) return { ...row, time, status:"pending" as const, top3:null, bottom2:null };
      const sample = today && samples[row.round];
      return sample ? {...row,time,top3:sample[0],bottom2:sample[1]} : {...row,time};
    });
    return { ...item, rounds, total };
  });
}

// Replay the member snapshot in mock mode. Keep the deadline stable across navigation.
let started: number | undefined;
export function mockSnapshotStart() {
  if (started !== undefined) return started;
  const now = Date.now();
  if (typeof window === "undefined") return now;
  try {
    const saved = Number(sessionStorage.getItem("lottery-snapshot-start"));
    started = saved && saved <= now && now - saved < 86400000 && bangkokToday(new Date(saved)) === bangkokToday() ? saved : now;
    sessionStorage.setItem("lottery-snapshot-start", String(started));
  } catch { started = now; }
  return started;
}

export function snapshotMarket(slug: string, now: Date, start = mockSnapshotStart()) {
  const date = bangkokToday(new Date(start));
  const snapshot = new Date(date + "T21:44:34+07:00");
  const market = marketAt(slug, snapshot);
  const daily = slug.startsWith("yiki-");
  const overnight = slug === "dow-jones";
  const duration = overnight ? 14426 : market.seconds;
  const deadline = start + duration * 1000;
  const seconds = daily ? Infinity : Math.max(0, Math.ceil((deadline - now.getTime()) / 1000));
  const drawDate = overnight ? shiftIsoDate(date, 1) : date;
  return {
    ...market, seconds, daily, date, drawDate,
    time: overnight ? "01:45" : market.time,
    closeAt: duration ? new Date(deadline).toISOString() : undefined,
    clock: daily ? "" : new Date(seconds * 1000).toISOString().slice(11,19),
    href: daily ? "/lottery/" + slug : seconds ? "/lottery/" + slug + "/" + market.round + "?layout=classic"
      : "/lottery/results?productId=" + slug.replace(/-pm$/, ""),
  };
}
