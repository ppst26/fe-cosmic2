import { buildGamePlayHref } from "@/lib/gamePlayPaths";

/** รายการการ์ดแนะนำเกมแตกดี — HotJackpotRecommend.tsx */
export interface HotJackpotRecommendItem {
  id: string;
  gameTitle: string;
  provider: string;
  href: string;
  coverSrc: string;
  playerMasked: string;
  /** ยอดแจ็คพอตเริ่มต้น (มีการขยับเล็กน้อยบน UI) */
  jackpotBase: number;
}

const hitzCover = (file: string) => `/hitz game/${encodeURIComponent(file)}`;

export const HOT_JACKPOT_RECOMMEND_ITEMS: HotJackpotRecommendItem[] = [
  {
    id: "hot-jackpot-wild-bounty",
    gameTitle: "Wild Bounty Showdown",
    provider: "PG Soft",
    href: buildGamePlayHref({
      id: "game-wild-bounty",
      title: "Wild Bounty Showdown",
      provider: "PG Soft",
    }),
    coverSrc: hitzCover("wildBounty.webp"),
    playerMasked: "*****7641*****",
    jackpotBase: 295_714.5,
  },
  {
    id: "hot-jackpot-treasures-aztec",
    gameTitle: "Treasures of Aztec",
    provider: "PG Soft",
    href: buildGamePlayHref({
      id: "game-treasures-aztec",
      title: "Treasures of Aztec",
      provider: "PG Soft",
    }),
    coverSrc: "/assets/games/treasures-of-aztec.jpg",
    playerMasked: "*****3928*****",
    jackpotBase: 412_880.25,
  },
  {
    id: "hot-jackpot-mahjong",
    gameTitle: "Mahjong Ways",
    provider: "PG Soft",
    href: buildGamePlayHref({
      id: "game-mahjong-ways",
      title: "Mahjong Ways",
      provider: "PG Soft",
    }),
    coverSrc: hitzCover("majongway.webp"),
    playerMasked: "*****974*****",
    jackpotBase: 677_030,
  },
  {
    id: "hot-jackpot-lucky-neko",
    gameTitle: "Lucky Neko",
    provider: "PG Soft",
    href: buildGamePlayHref({
      id: "game-lucky-neko",
      title: "Lucky Neko",
      provider: "PG Soft",
    }),
    coverSrc: hitzCover("lucky neko.webp"),
    playerMasked: "*****5510*****",
    jackpotBase: 188_420.75,
  },
];

/** พูลเกมสำหรับการ์ด "สุ่มเกมแตกดี" — สลับเกมมาแสดงเรื่อยๆ (HotJackpotRecommend) */
export interface HotJackpotPoolGame {
  id: string;
  title: string;
  provider: string;
  coverSrc: string;
  /** ช่วงยอดแจ็คพอตที่สุ่มได้ */
  jackpotMin: number;
  jackpotMax: number;
}

export const HOT_JACKPOT_RANDOM_POOL: HotJackpotPoolGame[] = [
  { id: "game-super-ace", title: "Super Ace", provider: "JILI", coverSrc: hitzCover("super ace.webp"), jackpotMin: 120_000, jackpotMax: 520_000 },
  { id: "game-win-win-neko", title: "Win Win Neko", provider: "PG Soft", coverSrc: hitzCover("winwin neko.webp"), jackpotMin: 90_000, jackpotMax: 410_000 },
  { id: "game-songkran-splash", title: "Songkran Splash", provider: "PG Soft", coverSrc: hitzCover("songkran splash.webp"), jackpotMin: 150_000, jackpotMax: 640_000 },
  { id: "game-super-element", title: "Super Element", provider: "Pragmatic Play", coverSrc: hitzCover("superelement.webp"), jackpotMin: 80_000, jackpotMax: 360_000 },
  { id: "game-devil-fire", title: "Devil Fire", provider: "Pragmatic Play", coverSrc: hitzCover("devil.webp"), jackpotMin: 110_000, jackpotMax: 480_000 },
  { id: "game-sugar-bang-100", title: "Sugar Bang Bang", provider: "PG Soft", coverSrc: "/assets/games/sugar-bang-100.jpg", jackpotMin: 70_000, jackpotMax: 300_000 },
  { id: "game-mahjong-phoenix", title: "Mahjong Phoenix", provider: "PG Soft", coverSrc: "/assets/games/mahjong-phoenix.jpg", jackpotMin: 130_000, jackpotMax: 560_000 },
  { id: "game-nom-nom-fat-cat", title: "Nom Nom Fat Cat", provider: "PG Soft", coverSrc: "/assets/games/nom-nom-fat-cat.jpg", jackpotMin: 60_000, jackpotMax: 280_000 },
  { id: "game-farmstead-fortune", title: "Farmstead Fortune", provider: "PG Soft", coverSrc: "/assets/games/farmstead-fortune.jpg", jackpotMin: 75_000, jackpotMax: 330_000 },
  { id: "game-roma", title: "Roma", provider: "Pragmatic Play", coverSrc: "/assets/games/roma.jpg", jackpotMin: 95_000, jackpotMax: 420_000 },
];
