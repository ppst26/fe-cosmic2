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
