import type { GemsStoreData } from "./gemsStore";
import type { WheelData } from "./wheel";
import type { WheelPrizeHistoryRow } from "@/app/types/reward";

// Reference catalog and rules for the local mock. Never persist staging account data.
export const referralProgram = {
  minimum: 10,
  clicks: 0,
  tiers: [
    { level: 2, loss: 0.2, turnover: 0.05 },
    { level: 3, loss: 0.02, turnover: 0.005 },
  ],
};

export const initialRewards = {
  gems: 13.5,
  credits: 0,
  events: [] as {id: string; source: string; credits: number; gems: number; at: string}[],
  asOf: 0,
  tickets: 0,
  dailyUsed: 0,
  weeklyUsed: 0,
  history: [] as WheelPrizeHistoryRow[],
  days: [] as number[],
  milestones: [] as number[],
};
export type Rewards = typeof initialRewards;
export const limits = { daily: 1, weekly: 5 };
export const offers = [
  [50, 500, "tier1"],
  [100, 990, "tier1"],
  [200, 1980, "tier2"],
  [500, 2450, "tier2"],
  [1000, 4900, "tier3"],
] as const;

export function storePreview(store: GemsStoreData, en: boolean) {
  return {
    ...store,
    packages: offers.map(([credits, gemsCost, tier]) => ({
      id: "pkg-" + credits, credits, gemsCost, coinSrc: store.coinAssets[tier],
    })),
    terms: en ? [
      "Redeemed gems cannot be refunded or transferred.",
      "Credits are added to your main wallet immediately after redemption.",
      "Daily and weekly redemption limits are shown above.",
    ] : [
      "เพชรที่แลกแล้วไม่สามารถคืนหรือโอนได้",
      "เครดิตที่ได้รับจะเข้ากระเป๋าหลักทันทีหลังแลกสำเร็จ",
      "จำนวนครั้งที่แลกได้ต่อวันและต่อสัปดาห์เป็นไปตามที่แสดงด้านบน",
    ],
  };
}

export function wheelPreview(wheel: WheelData, en: boolean): WheelData {
  return {
    ...wheel,
    gemsPerSpin: 10,
    ticketsPerSpin: 1,
    segments: [3, 10, 20, 50, 10, 20, 50, 500].map((amount, i) => ({
      id: "w" + (i + 1),
      kind: i < 4 ? "gems" : "credit",
      label: i < 4 ? (en ? amount + " gems" : "เพชร " + amount) : amount + (en ? " credits" : " เครดิต"),
    })),
  };
}

export function redemptionBlock(state: Rewards, cost: number) {
  if (state.dailyUsed >= limits.daily) return "day";
  if (state.weeklyUsed >= limits.weekly) return "week";
  if (state.gems < cost) return "balance";
  return null;
}

export function rewardsAt(state: Rewards, day: number): Rewards {
  if (state.asOf === day) return state;
  const newWeek = day - weekDay(day) !== state.asOf - weekDay(state.asOf);
  return {
    ...state, asOf: day, dailyUsed: 0,
    weeklyUsed: newWeek ? 0 : state.weeklyUsed,
  };
}

export function validRewards(value: unknown) {
  const state = value as Partial<Rewards> | null;
  return !!state && [state.asOf, state.credits, state.gems, state.tickets, state.dailyUsed, state.weeklyUsed].every(Number.isFinite)
    && Array.isArray(state.events) && state.events.every(e => e && typeof e.source === "string" && Number.isFinite(e.credits) && Number.isFinite(e.gems) && Number.isFinite(Date.parse(e.at)))
    && Array.isArray(state.days) && Array.isArray(state.history) && Array.isArray(state.milestones);
}

export function redeem(state: Rewards, cost: number) {
  if (redemptionBlock(state, cost)) return state;
  const offer = offers.find(([, price]) => price === cost);
  if (!offer) return state;
  return { ...state, credits: state.credits + offer[0], gems: state.gems - cost, dailyUsed: state.dailyUsed + 1, weeklyUsed: state.weeklyUsed + 1 };
}

export function spin(state: Rewards, row: WheelPrizeHistoryRow): Rewards {
  const cost = row.method === "gems" ? 10 : 0;
  const tickets = row.method === "ticket" ? 1 : 0;
  if (state.gems < cost || state.tickets < tickets) return state;
  return {
    ...state,
    gems: state.gems - cost + (row.prizeKind === "gems" ? Number(row.amount) : 0),
    credits: state.credits + (row.prizeKind === "credit" ? Number(row.amount) : 0),
    tickets: state.tickets - tickets,
    history: [row, ...state.history].slice(0, 50),
  };
}

export function bangkokDay(now: number) {
  return Math.floor((now + 7 * 3600000) / 86400000);
}
export function weekDay(day: number) {
  return (day + 3) % 7 + 1;
}
export function checkIn(state: Rewards, day: number, amount: number): Rewards {
  if (state.days.includes(day)) return state;
  return { ...state, days: [...state.days, day], gems: state.gems + amount };
}
export function milestone(state: Rewards, target: number, amount: number): Rewards {
  if (state.days.length < target || state.milestones.includes(target)) return state;
  return { ...state, milestones: [...state.milestones, target], gems: state.gems + amount };
}

export const memberRank = {
  currentRankId: "vip1",
  nextRankId: "vip2",
  levelUpTarget: { vipLevel: 2, depositTarget: 3000, turnoverTarget: 3000 },
  depositProgress: 850,
  turnoverProgress: 2145,
} as const;

export const maintenance = {
  daysRemaining: 26, depositProgress: 550, turnoverProgress: 1641, depositTarget: 100, turnoverTarget: 100,
};

export function benefitValue(id: string, level: number) {
  if (!level) return "—";
  if (id === "maintain-deposit" || id === "maintain-turnover") {
    return level === 1 ? "100" : level === 2 ? "1,000" : "10,000";
  }
  if (id === "deposit-condition" || id === "turnover-condition") {
    return [0,300,3000,108000,350000,655000,2000000,6200000,10000000,20000000,30000000][level]?.toLocaleString("en-US") ?? "—";
  }
  return "—";
}

export function postReward(state: Rewards, change: (state: Rewards) => Rewards, source: string, id: string, at: string) {
  if (state.events.some(event => event.id === id)) return state;
  const next = change(state);
  if (next === state) return state;
  const event = { id, at, source, credits: next.credits - state.credits, gems: next.gems - state.gems };
  if (![event.credits, event.gems].every(Number.isFinite) || next.gems < 0 || next.credits < 0) return state;
  return { ...next, events: [event, ...state.events] };
}

export function availableFunds(balance: number, limit: number, credits: number, reserved: number) {
  return Math.max(0, Math.round((Math.min(balance, limit) + credits - reserved) * 100) / 100);
}
