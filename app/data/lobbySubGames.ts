/**
 * รายการเกมย่อยของค่ายคาสิโนสด / กีฬา สำหรับ drilldown ในหน้าแรก (มือถือ)
 * mock ฝั่ง UI — ตัวเกมจริงจะมาจาก API ภายหลัง; ไม่แตะ getGamesByProvider ของ glass
 */

import type { ProviderGameItem } from "@/app/types/providers";

const TONES: { bg: string; accent: string }[] = [
  { bg: "from-[#3a1457] via-[#1d0f33] to-[#0a0a1a]", accent: "#c084fc" },
  { bg: "from-[#4a1230] via-[#220d1b] to-[#0a0a1a]", accent: "#f472b6" },
  { bg: "from-[#14284f] via-[#0e1530] to-[#0a0a1a]", accent: "#60a5fa" },
  { bg: "from-[#0f3a3f] via-[#0b1e24] to-[#0a0a1a]", accent: "#5eead4" },
  { bg: "from-[#4a2a12] via-[#241509] to-[#0a0a1a]", accent: "#fb923c" },
];

const CASINO_TABLES = [
  "Baccarat",
  "Speed Baccarat",
  "No Commission Baccarat",
  "Roulette",
  "Dragon Tiger",
  "Sic Bo",
  "Blackjack",
  "Bull Bull",
  "Fan Tan",
  "Thai Hi-Lo",
  "Andar Bahar",
  "Lightning Roulette",
];

const SPORT_TYPES = [
  "Football",
  "Basketball",
  "Tennis",
  "Volleyball",
  "Badminton",
  "E-Sports",
  "Boxing",
  "Muay Thai",
  "Baseball",
  "Table Tennis",
  "Horse Racing",
  "Virtual Sports",
];

function build(providerId: string, titles: string[], category: string): ProviderGameItem[] {
  return titles.map((title, idx) => {
    const tone = TONES[idx % TONES.length];
    return {
      id: `${providerId}-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      title,
      providerId,
      category,
      artType: "table",
      bgGradient: tone.bg,
      accentColor: tone.accent,
      badge: idx === 0 ? "HOT" : undefined,
    };
  });
}

/** โต๊ะ/ห้องของค่ายคาสิโนสด */
export function getCasinoTablesByProvider(providerId: string): ProviderGameItem[] {
  return build(providerId, CASINO_TABLES, "casino");
}

/** ประเภทกีฬาของค่ายกีฬา */
export function getSportTypesByProvider(providerId: string): ProviderGameItem[] {
  return build(providerId, SPORT_TYPES, "sport");
}
