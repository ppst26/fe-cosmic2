import {
  Home,
  Gamepad2,
  Club,
  CircleDot,
  Disc3,
  Coins,
  Crosshair,
  Layers3,
  Dices,
  Swords,
  BarChart3,
  Landmark,
  Settings2,
} from "lucide-react";
import { TabKey } from "./games";

// 1. Tabs สำหรับ GameLobbySection
export const LOBBY_TABS: { key: TabKey; label: string }[] = [
  { key: "hot", label: "เกมฮิต" },
  { key: "recent", label: "เล่นล่าสุด" },
  { key: "favorite", label: "เกมโปรด" },
];

// 2. หมวดหมู่แนวตั้งสำหรับ GameLobbySection (Sidebar)
export const LOBBY_CATEGORIES = [
  { key: "home", label: "หน้าหลัก", icon: "/sidebar-icon/home.webp", Icon: Home },
  { key: "slot", label: "สล็อต", icon: "/sidebar-icon/slot.webp", Icon: Gamepad2 },
  { key: "casino", label: "คาสิโน", icon: "/sidebar-icon/casino.webp", Icon: Club },
  { key: "sport", label: "กีฬา", icon: "/sidebar-icon/sport.webp", Icon: CircleDot },
  { key: "lotto", label: "หวย", icon: "/sidebar-icon/lotto.webp", Icon: Disc3 },
  { key: "fish", label: "ยิงปลา", icon: "/sidebar-icon/fishing.webp", Icon: Crosshair },
  { key: "card", label: "ไพ่", icon: "/sidebar-icon/table.webp", Icon: Layers3 },
] as const;

// 3. หมวดหมู่เกมสำหรับ Header แนวนอน (Desktop Header)
export const DESKTOP_HEADER_NAV = [
  { id: "home", label: "หน้าหลัก", icon: "/menu-icon/home.avif", Icon: Landmark },
  { id: "slot", label: "สล็อต", icon: "/menu-icon/slot.avif", Icon: Gamepad2 },
  { id: "casino", label: "คาสิโน", icon: "/menu-icon/casino.avif", Icon: Club },
  { id: "sport", label: "กีฬา", icon: "/menu-icon/sport.avif", Icon: CircleDot },
  { id: "lotto", label: "หวย", icon: "/menu-icon/lotto.avif", Icon: Disc3 },
  { id: "fish", label: "ยิงปลา", icon: "/menu-icon/fish.avif", Icon: Crosshair },
  { id: "table", label: "ไพ่", icon: "/menu-icon/card.avif", Icon: Layers3 },
  { id: "others", label: "อื่นๆ", icon: "/menu-icon/diamond.avif", Icon: Settings2 },
];

// 4. หมวดหมู่เกมสำหรับ CategoryNav.tsx
export const NAV_CATEGORIES = [
  { id: "home", name: "หน้าหลัก", icon: "/menu-icon/home.avif", iconType: "home" },
  { id: "slot", name: "สล็อต", icon: "/menu-icon/slot.avif", iconType: "slot" },
  { id: "casino", name: "คาสิโน", icon: "/menu-icon/casino.avif", iconType: "casino" },
  { id: "sport", name: "กีฬา", icon: "/menu-icon/sport.avif", iconType: "sport" },
  { id: "lotto", name: "หวย", icon: "/menu-icon/lotto.avif", iconType: "lotto" },
  { id: "fish", name: "ยิงปลา", icon: "/menu-icon/fish.avif", iconType: "fish" },
  { id: "table", name: "ไพ่", icon: "/menu-icon/card.avif", iconType: "table" },
  { id: "others", name: "อื่นๆ", icon: "/menu-icon/diamond.avif", iconType: "others" },
];
