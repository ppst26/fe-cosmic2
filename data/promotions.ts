export interface PromotionItem {
  id: string;
  title: string;
  desc: string;
  tag: string;
  badgeColor: string;
  emoji: string;
  category: "general" | "special";
  minDeposit?: number;
  maxBonus?: string;
  turnover?: string;
  rules?: string[];
  bannerUrl?: string;
}

export interface ActivityItem {
  id: string;
  name: string;
  emoji: string;
}

export const PROMOTIONS: PromotionItem[] = [
  {
    id: "p1",
    title: "โปรฝาก X2 รับได้ทั้งวัน",
    desc: "โปรฝาก X2 รับได้ทั้งวัน รับโบนัสทุกยอดฝาก ถอนไม่อั้น",
    tag: "โบนัส 10%",
    badgeColor: "from-amber-500 via-orange-600 to-red-600",
    emoji: "🎁",
    category: "general",
    minDeposit: 100,
    maxBonus: "10,000,000 บาท",
    turnover: "3 เท่า",
    rules: [
      "ฝากเงินขั้นต่ำ 100 บาท รับโบนัสเพิ่ม 10% ทุกยอดฝาก",
      "ทำเทิร์นโอเวอร์เพียง 3 เท่า สามารถถอนเงินได้ทันที",
      "ถอนเงินได้ไม่อั้น ไม่จำกัดยอดถอนสูงสุด",
      "เล่นได้ทุกค่ายเกม สล็อต, คาสิโนสด, กีฬา",
    ],
  },
  {
    id: "p2",
    title: "Happytime (แฮปปี้ไทม์)",
    desc: "Happytime (แฮปปี้ไทม์) โบนัสพิเศษในช่วงเวลาทองคำ 12:00 - 14:00 และ 20:00 - 22:00",
    tag: "โบนัส 100%",
    badgeColor: "from-pink-500 via-purple-600 to-rose-600",
    emoji: "🎉",
    category: "general",
    minDeposit: 200,
    maxBonus: "1,000 บาท",
    turnover: "5 เท่า",
    rules: [
      "รับได้เฉพาะช่วงเวลา 12:00 - 14:00 น. และ 20:00 - 22:00 น. เท่านั้น",
      "ฝากขั้นต่ำ 200 บาท รับโบนัส 100% สูงสุด 1,000 บาท",
      "ทำเทิร์นโอเวอร์ 5 เท่า ถอนได้สูงสุด 5 เท่าของยอดฝาก+โบนัส",
      "เฉพาะหมวดหมู่เกมสล็อตเท่านั้น",
    ],
  },
  {
    id: "p3",
    title: "Onetime (โปรโมชั่นใช้ครั้งเดียว)",
    desc: "Onetime (โปรโมชั่นใช้ครั้งเดียว) โบนัสต้อนรับสุดคุ้ม รับสิทธิ์ได้ยูสเซอร์ละ 1 ครั้ง",
    tag: "ONE TIME",
    badgeColor: "from-purple-600 via-indigo-600 to-blue-600",
    emoji: "💎",
    category: "general",
    minDeposit: 100,
    maxBonus: "500 บาท",
    turnover: "4 เท่า",
    rules: [
      "สำหรับสมาชิกที่ยังไม่เคยรับโปรนี้ สิทธิ์ 1 ครั้งต่อ 1 บัญชี",
      "ฝาก 100 รับฟรีทันที 200 บาท",
      "ทำเทิร์นโอเวอร์ 4 เท่า ถอนเงินได้สูงสุด 2,000 บาท",
    ],
  },
  {
    id: "p4",
    title: "สมาชิกใหม่ โบนัส 50%",
    desc: "ต้อนรับสมาชิกใหม่ ฝากครั้งแรกรับโบนัสเพิ่ม 50% ทันที",
    tag: "NEW MEMBER",
    badgeColor: "from-cyan-500 via-blue-600 to-indigo-600",
    emoji: "✨",
    category: "special",
    minDeposit: 100,
    maxBonus: "2,500 บาท",
    turnover: "4 เท่า",
    rules: [
      "เฉพาะสมาชิกที่สมัครใหม่และฝากเงินครั้งแรกเท่านั้น",
      "รับโบนัส 50% สูงสุด 2,500 บาท",
      "ทำเทิร์นโอเวอร์ 4 เท่า ถอนได้ไม่อั้น",
    ],
  },
  {
    id: "p5",
    title: "คืนยอดเสีย 5% ทุกสัปดาห์",
    desc: "เล่นเสียไม่ต้องกังวล คืนยอดเสียอัตโนมัติทุกวันจันทร์ ถอนได้ทันทีไม่ติดเทิร์น",
    tag: "CASHBACK 5%",
    badgeColor: "from-emerald-500 via-teal-600 to-cyan-600",
    emoji: "💵",
    category: "special",
    minDeposit: 0,
    maxBonus: "50,000 บาท/สัปดาห์",
    turnover: "ไม่ติดเทิร์น (0 เท่า)",
    rules: [
      "คำนวณจากยอดเสียสุทธิตลอดสัปดาห์ (จันทร์ - อาทิตย์)",
      "คืนเงินเข้ากระเป๋าอัตโนมัติทุกวันจันทร์ ก่อนเวลา 14:00 น.",
      "สามารถถอนเงินสดได้ทันที ไม่ต้องทำเทิร์นโอเวอร์",
    ],
  },
  {
    id: "p6",
    title: "โปรโมชั่นวันเกิด รับเครดิตฟรี 1,000 บาท",
    desc: "สุขสันต์วันเกิดแด่สมาชิกคนพิเศษ รับของขวัญวันเกิดเครดิตฟรีทันที",
    tag: "BIRTHDAY",
    badgeColor: "from-amber-400 via-pink-500 to-purple-600",
    emoji: "🎂",
    category: "special",
    minDeposit: 0,
    maxBonus: "1,000 บาท",
    turnover: "1 เท่า",
    rules: [
      "สำหรับสมาชิกที่มียอดเล่นสะสม และแสดงบัตรประชาชนเพื่อยืนยันวันเกิด",
      "รับเครดิตฟรี 1,000 บาท ในเดือนเกิด",
      "ทำเทิร์นโอเวอร์เพียง 1 เท่า ถอนได้ทันที",
    ],
  },
];

export const SIDEBAR_ACTIVITIES: ActivityItem[] = [
  { id: "a1", name: "จัดอันดับ", emoji: "🏆" },
  { id: "a2", name: "โปรอัปเดตเบอร์", emoji: "📞" },
  { id: "a3", name: "คอมมิชชั่นพิเศษ", emoji: "💰" },
  { id: "a4", name: "โปร Tier VIP", emoji: "👑" },
  { id: "a5", name: "รับเงินคืน", emoji: "💸" },
];
