export interface MostOnlineItem {
  id: string;
  name: string;
  brand: string;
  subBrand: string;
  category: string;
  players: string;
  badge: string;
  accentColor: string;
  /** ภาพค่ายจาก public/slots หรือ public/casino */
  thumbnail: string;
  featureHighlight: string;
}

export const MOST_ONLINE_GAMES: MostOnlineItem[] = [
  {
    id: "mo-1",
    name: "Fortune Rabbit & Mahjong",
    brand: "PG SOFT",
    subBrand: "POCKET GAMES SOFT",
    category: "สล็อตยอดนิยม",
    players: "30,000",
    badge: "HOT",
    accentColor: "#f43f5e",
    thumbnail: "/slots/pg.webp",
    featureHighlight: "โบนัสแตกง่าย x5000",
  },
  {
    id: "mo-2",
    name: "Sexy Baccarat Classic",
    brand: "SEXY GAMING",
    subBrand: "LIVE BACCARAT",
    category: "คาสิโนสด",
    players: "18,200",
    badge: "HOT",
    accentColor: "#f43f5e",
    thumbnail: "/casino/ae.webp",
    featureHighlight: "ดีลเลอร์สาวสวย 24 ชม.",
  },
  {
    id: "mo-3",
    name: "SA Gaming VIP Live",
    brand: "SA GAMING",
    subBrand: "ENTERTAINMENT",
    category: "คาสิโนสด 4K",
    players: "7,278",
    badge: "HOT",
    accentColor: "#f43f5e",
    thumbnail: "/casino/sa.webp",
    featureHighlight: "โต๊ะสปีดบาคาร่า",
  },
  {
    id: "mo-4",
    name: "King Midas Golden Touch",
    brand: "KING MIDAS",
    subBrand: "CASINO & SLOTS",
    category: "สล็อตแจ็คพอต",
    players: "7,807",
    badge: "HOT",
    accentColor: "#f43f5e",
    thumbnail: "/slots/Goldy.webp",
    featureHighlight: "รางวัลแจ็คพอตใหญ่",
  },
  {
    id: "mo-5",
    name: "Gates of Olympus 1000",
    brand: "PRAGMATIC PLAY",
    subBrand: "DROPS & WINS",
    category: "สล็อตสายฟ้า",
    players: "24,650",
    badge: "HOT",
    accentColor: "#f43f5e",
    thumbnail: "/slots/pragmaticplay.webp",
    featureHighlight: "ตัวคูณคอมโบต่อเนื่อง",
  },
  {
    id: "mo-6",
    name: "Roma X & Golden Dragon",
    brand: "JOKER GAMING",
    subBrand: "SLOT & ARCADE",
    category: "สล็อตระดับตำนาน",
    players: "14,320",
    badge: "HOT",
    accentColor: "#f43f5e",
    thumbnail: "/slots/joker.webp",
    featureHighlight: "ฟันสิงโตโบนัสฟรีสปิน",
  },
];
