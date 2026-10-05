export interface HallOfFameBet {
  id: string;
  user: string;
  avatar: string;
  avatarBg: string;
  game: string;
  gameCategory: string;
  coef: string;
  coefNum: number;
  payout: number;
  currency: "THB" | "USDT";
  timeAgo: string;
}

export const INITIAL_HALL_OF_FAME_BETS: HallOfFameBet[] = [
  {
    id: "hof-1",
    user: "WinnerOffense",
    avatar: "🥷",
    avatarBg: "bg-purple-950/80",
    game: "Forbidden Alchemy",
    gameCategory: "สล็อต",
    coef: "x2.11",
    coefNum: 2.11,
    payout: 6320.0,
    currency: "THB",
    timeAgo: "1 วินาทีที่แล้ว",
  },
  {
    id: "hof-2",
    user: "LuckyDragon99",
    avatar: "🥷",
    avatarBg: "bg-indigo-950/80",
    game: "Dreams of Macau",
    gameCategory: "สล็อต",
    coef: "x3.44",
    coefNum: 3.44,
    payout: 17214.0,
    currency: "THB",
    timeAgo: "4 วินาทีที่แล้ว",
  },
  {
    id: "hof-3",
    user: "GhostPlayer",
    avatar: "🥷",
    avatarBg: "bg-zinc-900",
    game: "Hot Pepper 1000",
    gameCategory: "สล็อต",
    coef: "x12.50",
    coefNum: 12.5,
    payout: 25000.0,
    currency: "THB",
    timeAgo: "7 วินาทีที่แล้ว",
  },
  {
    id: "hof-4",
    user: "ZeusStriker",
    avatar: "🥷",
    avatarBg: "bg-blue-950/80",
    game: "Zeus Goes Wild",
    gameCategory: "สล็อต",
    coef: "x2.98",
    coefNum: 2.98,
    payout: 8940.0,
    currency: "THB",
    timeAgo: "12 วินาทีที่แล้ว",
  },
  {
    id: "hof-5",
    user: "CryptoVip_88",
    avatar: "🥷",
    avatarBg: "bg-emerald-950/80",
    game: "Book Of Rebirth",
    gameCategory: "สล็อต",
    coef: "x4.97",
    coefNum: 4.97,
    payout: 23850.0,
    currency: "THB",
    timeAgo: "16 วินาทีที่แล้ว",
  },
  {
    id: "hof-6",
    user: "CyberQueen",
    avatar: "👩‍🎤",
    avatarBg: "bg-fuchsia-950/80",
    game: "Treasures of Aztec",
    gameCategory: "สล็อต",
    coef: "x58.20",
    coefNum: 58.2,
    payout: 116400.0,
    currency: "THB",
    timeAgo: "22 วินาทีที่แล้ว",
  },
  {
    id: "hof-7",
    user: "MasterBaccarat",
    avatar: "🕶️",
    avatarBg: "bg-amber-950/80",
    game: "Sexy Baccarat VIP",
    gameCategory: "คาสิโน",
    coef: "x8.50",
    coefNum: 8.5,
    payout: 42500.0,
    currency: "THB",
    timeAgo: "28 วินาทีที่แล้ว",
  },
];
