/** ข้อมูลค่ายแบบเดิมของ black-purple (ไม่ใช้แล้ว — หน้า lobby ใช้ ProviderItem จาก app/types/lobby ผ่าน lib/api/lobby) */
export interface ProviderItem {
  id: string;
  name: string;
  shortName: string;
  emoji?: string;
  image?: string;
  accentGradient?: string;
  characterEmoji?: string;
}

// Mock Data: Leading Game Providers (12 ค่ายเกมชั้นนำ)
export const PROVIDERS: ProviderItem[] = [
  {
    id: "pg",
    name: "PG SOFT",
    shortName: "PG",
    image: "/slots/pg.webp",
    emoji: "📱",
    characterEmoji: "🧝🏻‍♀️",
    accentGradient: "from-purple-900/60 to-purple-950/80",
  },
  {
    id: "askme",
    name: "AskMeSlot",
    shortName: "AMS",
    image: "/slots/askmeslot.webp",
    emoji: "🎰",
    characterEmoji: "🤠",
    accentGradient: "from-amber-900/50 to-purple-950/80",
  },
  {
    id: "sunni",
    name: "Sunni Games",
    shortName: "SUNNI",
    image: "/slots/Sunni Games.webp",
    emoji: "🎮",
    characterEmoji: "👸🏻",
    accentGradient: "from-fuchsia-950/60 to-purple-950/80",
  },
  {
    id: "jili",
    name: "JILI",
    shortName: "JILI",
    image: "/slots/JILI.webp",
    emoji: "🃏",
    characterEmoji: "🦹🏻‍♂️",
    accentGradient: "from-amber-950/70 to-red-950/80",
  },
  {
    id: "nextspin",
    name: "NextSpin",
    shortName: "NEX",
    image: "/slots/Nextspin.webp",
    emoji: "🐯",
    characterEmoji: "🐅",
    accentGradient: "from-orange-950/60 to-purple-950/80",
  },
  {
    id: "letsgo",
    name: "Let's GO!",
    shortName: "GO",
    image: "/slots/1Up Spin.webp",
    emoji: "🏴‍☠️",
    characterEmoji: "🧙🏻‍♂️",
    accentGradient: "from-emerald-950/60 to-purple-950/80",
  },
  {
    id: "pp",
    name: "PP SLOT",
    shortName: "PP",
    image: "/slots/pragmaticplay.webp",
    emoji: "⚡",
    characterEmoji: "⚡",
    accentGradient: "from-blue-950/60 to-purple-950/80",
  },
  {
    id: "ses",
    name: "Sexy Slot",
    shortName: "SES",
    image: "/slots/sexyslot.webp",
    emoji: "🍒",
    characterEmoji: "🔥",
    accentGradient: "from-red-950/60 to-purple-950/80",
  },
  {
    id: "amigo",
    name: "Ameba",
    shortName: "AMIGO",
    image: "/slots/Ameba.webp",
    emoji: "🪅",
    characterEmoji: "🌵",
    accentGradient: "from-amber-950/60 to-purple-950/80",
  },
  {
    id: "habanero",
    name: "Habanero",
    shortName: "HB",
    image: "/slots/Habanero.webp",
    emoji: "🌶️",
    characterEmoji: "🧟",
    accentGradient: "from-pink-950/60 to-purple-950/80",
  },
  {
    id: "vertex",
    name: "Joker Gaming",
    shortName: "VP",
    image: "/slots/joker.webp",
    emoji: "🦅",
    characterEmoji: "👑",
    accentGradient: "from-indigo-950/60 to-purple-950/80",
  },
  {
    id: "bng",
    name: "BNG",
    shortName: "BNG",
    image: "/slots/Booongo.webp",
    emoji: "🔮",
    characterEmoji: "🧙‍♀️",
    accentGradient: "from-teal-950/60 to-purple-950/80",
  },
];

