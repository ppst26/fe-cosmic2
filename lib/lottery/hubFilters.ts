import type { LotteryFeaturedItem, LotteryGridItem } from "@/app/types/lottery";
export type Market = LotteryFeaturedItem | LotteryGridItem;

export function categoryOf(item: Market) {
  const slug = item.href.split("/").pop() ?? "";
  if (slug.startsWith("yiki-")) return "online";
  if (["thai-government","thai-stock","baac"].includes(slug)) return "thai";
  if (/^(laos|hanoi|malaysia)/.test(slug)) return "foreign";
  return "stocks";
}

export function matchesStatus(item: Market, status: string) {
  if (status === "all") return true;
  const closed = "status" in item && item.status === "closed";
  if (status === "closed") return closed;
  if (closed) return false;
  if (status === "open") return true;
  // Mock catalogue has no explicit closing-soon flag.
  const clock = item.countdownLabel;
  if (typeof clock !== "string" || !/^\d+:\d{2}:\d{2}$/.test(clock)) return false;
  const [hours, minutes, seconds] = clock.split(":").map(Number);
  const left = hours * 3600 + minutes * 60 + seconds;
  return left > 0 && left <= 300;
}
