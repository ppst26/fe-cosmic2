/**
 * ตัวสร้างธีม — รัน: node scripts/themes/gen-themes.js (จาก root โปรเจกต์ไหนก็ได้ ไม่ต้องติดตั้งอะไรเพิ่ม)
 * เขียนทับ 2 ไฟล์: app/styles/themes.css และ lib/themes.ts — ห้ามแก้สองไฟล์นั้นมือ ให้แก้ที่นี่แล้วรันใหม่
 * กฎ CSS ที่ใช้ร่วมทุกธีมอยู่ใน scripts/themes/themes-static.css (ถูกต่อท้าย themes.css อัตโนมัติ)
 * ดูคู่มือ: docs/THEME-SWITCH-GUIDE.md
 */
const fs = require("fs");
const path = require("path");
process.chdir(path.resolve(__dirname, "../.."));

// สีตัวอย่าง (colors/bgColor) มาจาก array ใน setTheme ของ demo-legend-pro
// page/nav/card/card2/inner = พื้นผิว · ps/pe = ปุ่มหลักเริ่ม/จบ · accent = สีเน้น · on = ตัวอักษรบนปุ่ม
const DARK_SURF = { // thunder-x / sanim
  page: "#06070a", nav: "#0b0d11", card: "#17181b", card2: "#121316", inner: "#202020",
};
const T = [
  { key: "thunder-x", name: "Thunder X", dark: true, colors: ["#202020", "#0b0d11", "#ffd600"], bg: "#0c0303", ...DARK_SURF, ps: "#ffd600", pe: "#d9a800", accent: "#ffd600", on: "#111111" },
  { key: "dark-mix-berry", name: "Dark Mix Berry", dark: true, colors: ["#ff2d95", "#b5179e", "#ff7ac3"], bg: "#0f0f12", page: "#0b0b0e", nav: "#101015", card: "#17131a", card2: "#130f16", inner: "#1d1722", ps: "#ff2d95", pe: "#b5179e", accent: "#ff7ac3", on: "#ffffff" },
  { key: "tron", name: "Tron", dark: true, colors: ["#102993", "#050f3b", "#51b0ff"], bg: "#0c0303", page: "#030821", nav: "#040b30", card: "#081348", card2: "#061038", inner: "#0a1a62", ps: "#102993", pe: "#51b0ff", accent: "#51b0ff", on: "#ffffff" },
  { key: "sanim", name: "Sanim", dark: true, colors: ["#202020", "#0b0d11", "#df6709"], bg: "#0c0303", ...DARK_SURF, ps: "#df6709", pe: "#b34f00", accent: "#df6709", on: "#ffffff" },
  { key: "gatsby", name: "Gatsby", dark: true, colors: ["#101421", "#002830", "#fef1cf"], bg: "#000000", page: "#04060b", nav: "#0a0d18", card: "#101421", card2: "#0c101b", inner: "#0b2229", ps: "#fef1cf", pe: "#e2c98f", accent: "#fef1cf", on: "#1a1405" },
  { key: "wisdom", name: "Wisdom", dark: true, colors: ["#772639", "#400A1A", "#E6E6E6"], bg: "#0C0303", page: "#12040a", nav: "#2a0a14", card: "#300d1b", card2: "#260a15", inner: "#400a1a", ps: "#772639", pe: "#4a1224", accent: "#e6e6e6", on: "#e6e6e6" },
  { key: "sunfire", name: "Sunfire", dark: false, colors: ["#d9202e", "#99121d", "#ffd864"], bg: "#e4e4e4", ps: "#d9202e", pe: "#99121d", accent: "#d9202e", on: "#ffffff" },
  { key: "blue-syrah", name: "Blue Syrah", dark: false, colors: ["#4ea8ff", "#0078ab", "#ffd864"], bg: "#e4e4e4", ps: "#0078ab", pe: "#4ea8ff", accent: "#0078ab", on: "#ffffff" },
  { key: "good-witch", name: "Good Witch", dark: false, colors: ["#5ed076", "#10943e", "#ffd864"], bg: "#e4e4e4", ps: "#10943e", pe: "#5ed076", accent: "#10943e", on: "#ffffff" },
  { key: "mix-berry", name: "Mix Berry", dark: false, colors: ["#df5c90", "#741a61", "#ffd864"], bg: "#e4e4e4", ps: "#741a61", pe: "#df5c90", accent: "#741a61", on: "#ffffff" },
  { key: "mr-bond", name: "Mr Bond", dark: false, colors: ["#1f2735", "#0e131c", "#72a3f9"], bg: "#e4e4e4", ps: "#0e131c", pe: "#3b4a66", accent: "#2f5fc4", on: "#ffffff" },
];

// บทบาทสี: ga→gb ไล่สี header/footer/หัวการ์ด · icon/outline = ไอคอน+ขอบปุ่ม · action = ปุ่มหลัก (ฝาก/ถอน) · active = แท็บ active/line tab
const ROLES = {
  "thunder-x": { ga: "#202020", gb: "#0b0d11", icon: "#ffd600", action: "#ffd600", at: "#111111", active: "#ffd600", act: "#111111" },
  "dark-mix-berry": { ga: "#ff2d95", gb: "#b5179e", icon: "#ff7ac3", action: "#ff7ac3", at: "#2a0a1c", active: "#ff2d95", act: "#ffffff" },
  tron: { ga: "#102993", gb: "#050f3b", icon: "#51b0ff", action: "#51b0ff", at: "#04123a", active: "#102993", act: "#ffffff" },
  sanim: { ga: "#202020", gb: "#0b0d11", icon: "#df6709", action: "#df6709", at: "#ffffff", active: "#df6709", act: "#ffffff" },
  gatsby: { ga: "#101421", gb: "#002830", icon: "#fef1cf", action: "#fef1cf", at: "#1a1405", active: "#fef1cf", act: "#1a1405" },
  wisdom: { ga: "#772639", gb: "#400a1a", icon: "#e6e6e6", action: "#e6e6e6", at: "#2a0a14", active: "#772639", act: "#ffffff" },
  sunfire: { ga: "#d9202e", gb: "#99121d", icon: "#99121d", action: "#ffd864", at: "#3a2a00", active: "#d9202e", act: "#ffffff" },
  "blue-syrah": { ga: "#4ea8ff", gb: "#0078ab", icon: "#0078ab", action: "#ffd864", at: "#3a2a00", active: "#4ea8ff", act: "#08233d" },
  "good-witch": { ga: "#5ed076", gb: "#10943e", icon: "#10943e", action: "#ffd864", at: "#3a2a00", active: "#5ed076", act: "#0a2a14" },
  "mix-berry": { ga: "#df5c90", gb: "#741a61", icon: "#741a61", action: "#ffd864", at: "#3a2a00", active: "#df5c90", act: "#ffffff" },
  "mr-bond": { ga: "#1f2735", gb: "#0e131c", icon: "#0e131c", action: "#72a3f9", at: "#0b1530", active: "#1f2735", act: "#ffffff" },
};
for (const t of T) Object.assign(t, ROLES[t.key]);

const mix = (a, pa, b) => `color-mix(in srgb, ${a} ${pa}%, ${b})`;

function common(t) {
  return `  --t-ps: ${t.action};
  --t-pe: ${mix(t.action, 80, "black")};
  --t-ga: ${t.ga};
  --icon-accent: var(--t-icon);
  --cta-gold-fg: ${t.at};
  --t-at: ${t.at};
  --t-gb: ${t.gb};
  --t-icon: ${t.icon};
  --t-action: ${t.action};
  --t-active: ${t.active};
  --t-active-text: ${t.act};
  --chrome-bg: linear-gradient(180deg, var(--t-ga) 0%, var(--t-gb) 100%);
  --card-head-bg: var(--chrome-bg);
  --cta-secondary-border: var(--t-icon);
  --cta-secondary-border-hover: ${mix("var(--t-icon)", 80, "white")};
  --cta-primary-box-shadow-hover: inset 0 1px 0 rgba(255, 255, 255, 0.28), 0 0 10px ${mix("var(--t-ps)", 50, "transparent")};
  --t-accent: ${t.accent};
  --primary-start: var(--t-ps);
  --primary-mid: ${mix("var(--t-ps)", 50, "var(--t-pe)")};
  --primary-end: var(--t-pe);
  --primary-text: ${t.at};
  --primary-border: ${mix("var(--t-pe)", 80, "transparent")};
  --primary-glow-purple: ${mix("var(--t-ps)", 34, "transparent")};
  --primary-glow-blue: ${mix("var(--t-pe)", 16, "transparent")};
  --solid-dark-bg: ${mix("var(--t-ps)", 55, "black")};
  --solid-dark-bg-hover: ${mix("var(--t-ps)", 65, "black")};
  --solid-dark-border: ${mix("var(--t-pe)", 35, "transparent")};
  --accent-primary: var(--t-accent);
  --focus-ring: var(--t-accent);
  --accent-purple: var(--t-pe);
  --accent-blue: var(--t-accent);
  --purple-400: var(--t-accent);
  --purple-500: var(--t-pe);
  --purple-600: ${mix("var(--t-pe)", 70, "black")};
  --brand-violet-400: var(--t-accent);
  --brand-violet-500: var(--t-pe);
  --brand-violet-600: ${mix("var(--t-pe)", 70, "black")};
  --glow-purple: ${mix("var(--t-accent)", 20, "transparent")};
  --shadow-purple: 0 0 20px ${mix("var(--t-accent)", 20, "transparent")};
  --shadow-purple-strong: 0 0 32px ${mix("var(--t-accent)", 28, "transparent")};
  --gradient-brand: linear-gradient(135deg, var(--t-ga) 0%, var(--t-gb) 100%);
  --gradient-promo: linear-gradient(120deg, var(--t-ga) 0%, var(--t-gb) 100%);
  --line-tab-neon-gradient: linear-gradient(90deg, var(--t-active), var(--t-active));
  --semantic-accent: var(--t-accent);
  --brand-violet-700: ${mix("var(--t-pe)", 50, "black")};
  --nebula-violet: ${mix("var(--t-accent)", 14, "transparent")};
  --nebula-blue: ${mix("var(--bg-surface)", 35, "transparent")};
  --category-active-gradient: linear-gradient(180deg, ${mix("var(--t-accent)", 14, "transparent")}, ${mix("var(--t-pe)", 6, "transparent")}), var(--bg-surface-2);
  --cta-primary-glow: ${mix("var(--t-accent)", 20, "transparent")};
  --cta-primary-glow-strong: ${mix("var(--t-accent)", 28, "transparent")};
  --sheet-soft-fill: linear-gradient(145deg, ${mix("var(--bg-surface)", 85, "transparent")}, ${mix("var(--bg-surface-2)", 90, "transparent")});
  --sheet-soft-fill-hover: linear-gradient(145deg, ${mix("var(--surface-4)", 90, "transparent")}, ${mix("var(--bg-surface)", 92, "transparent")});
  --sheet-row-fill: linear-gradient(145deg, ${mix("var(--bg-surface)", 92, "transparent")}, ${mix("var(--bg-surface-2)", 95, "transparent")});
  --sheet-row-fill-hover: linear-gradient(145deg, var(--surface-4), var(--bg-surface));`;
}

function darkBlock(t) {
  return `[data-theme="${t.key}"] {
  color-scheme: dark;
  --bg-app: ${t.page};
  --bg-app-deep: ${mix(t.page, 70, "black")};
  --bg-nav: ${t.nav};
  --bg-surface: ${t.card};
  --bg-surface-2: ${t.card2};
  --bg-input: ${t.card2};
  --surface-4: ${mix(t.card2, 88, "white")};
  --surface-active: ${mix(t.card2, 78, t.ps)};
  --card-solid: ${t.card};
  --card-solid-2: ${t.card2};
  --inner-card-gray: ${t.inner};
  --inner-card-gray-border: rgba(255, 255, 255, 0.06);
  --surface-border: rgba(255, 255, 255, 0.08);
  --border-subtle: ${mix(t.card, 82, "white")};
  --border-default: ${mix(t.card, 76, "white")};
  --border-strong: ${mix(t.card, 66, "white")};
  --page-ambient: linear-gradient(180deg, ${t.page} 0%, ${mix(t.page, 82, "black")} 100%);
  --tab-solid-bg: ${t.card2};
  --tab-solid-bg-hover: ${mix(t.card2, 90, "white")};
  --tab-active-bg: linear-gradient(180deg, ${t.active}, ${mix(t.active, 84, "black")});
  --tab-border: rgba(255, 255, 255, 0.1);
${common(t)}
}`;
}

const LIGHT_BASE = `  color-scheme: light;
  --bg-app: #ebebee;
  --bg-app-deep: #e2e2e6;
  --bg-nav: #ffffff;
  --bg-surface: #ffffff;
  --bg-surface-2: #f4f4f6;
  --bg-input: #f1f1f4;
  --surface-4: #e9e9ee;
  --surface-active: #e3e3ea;
  --surface-glass: rgba(255, 255, 255, 0.85);
  --surface-glass-light: rgba(255, 255, 255, 0.7);
  --surface-overlay: rgba(20, 24, 33, 0.55);
  --card-solid: #ffffff;
  --card-solid-2: #f4f4f6;
  --inner-card-gray: #f0f0f3;
  --inner-card-gray-border: rgba(0, 0, 0, 0.07);
  --surface-border: rgba(0, 0, 0, 0.08);
  --border-subtle: #dcdce3;
  --border-default: #d2d2db;
  --border-strong: #b9b9c6;
  --border-gold: rgba(0, 0, 0, 0.14);
  --border-gold-soft: rgba(0, 0, 0, 0.1);
  --page-ambient: linear-gradient(180deg, #efeff2 0%, #e4e4e8 100%);
  --text-primary: #1b2230;
  --text-secondary: #4a5265;
  --text-muted: #6b7385;
  --text-disabled: #a0a6b4;
  --text-gold: #6b7385;
  --text-gold-strong: #3b4252;
  --icon-default: #4a5265;
  --icon-active: #1b2230;
  --stroke-soft: rgba(0, 0, 0, 0.06);
  --stroke-medium: rgba(0, 0, 0, 0.1);
  --stroke-accent: rgba(0, 0, 0, 0.22);
  --hover-overlay: rgba(0, 0, 0, 0.045);
  --pressed-overlay: rgba(0, 0, 0, 0.08);
  --selected-overlay: rgba(0, 0, 0, 0.07);
  --line-tab-track: rgba(0, 0, 0, 0.1);
  --tab-solid-bg: #f4f4f6;
  --tab-solid-bg-hover: #ebebf0;
  --tab-text: #1b2230;
  --tab-text-muted: #6b7385;
  --tab-border: rgba(0, 0, 0, 0.1);
  --shadow-card: none;
  --shadow-elevated: none;
  --shadow-float: none;
  --semantic-emphasis: #111827;
  --semantic-neutral: #4a5265;
  --semantic-muted: #6b7385;
  --semantic-reward: #b7791f;
  --semantic-success: #15803d;
  --semantic-warning: #b45309;
  --semantic-danger: #dc2626;
  --semantic-info: #2563eb;
  --color-white: #111827;
  --color-zinc-50: #09090b;
  --color-zinc-100: #18181b;
  --color-zinc-200: #27272a;
  --color-zinc-300: #3f3f47;
  --color-zinc-400: #52525c;
  --color-zinc-500: #71717b;
  --color-zinc-600: #9f9fa9;
  --color-zinc-700: #d4d4d8;
  --color-zinc-800: #e4e4e7;
  --color-zinc-900: #f4f4f5;
  --color-zinc-950: #fafafa;
  --color-emerald-300: #15803d;
  --color-emerald-400: #16a34a;
  --color-emerald-500: #15803d;
  --color-green-300: #15803d;
  --color-green-400: #16a34a;
  --color-green-500: #15803d;
  --color-rose-300: #b91c1c;
  --color-rose-400: #dc2626;
  --color-rose-500: #b91c1c;
  --color-red-300: #b91c1c;
  --color-red-400: #dc2626;
  --color-red-500: #b91c1c;
  --color-amber-300: #b45309;
  --color-amber-400: #d97706;
  --color-amber-500: #b45309;
  --color-yellow-300: #b45309;
  --color-yellow-400: #d97706;
  --color-yellow-500: #b45309;`;

function lightBlock(t) {
  return `[data-theme="${t.key}"] {
${LIGHT_BASE}
  --tab-active-bg: linear-gradient(180deg, ${t.active}, ${mix(t.active, 84, "black")});
${common(t)}
}`;
}

const header = `/**
 * Themes — สลับด้วย <html data-theme="key"> (ดู lib/theme.ts)
 * ไฟล์นี้สร้างจาก scripts/themes/gen-themes.js (อย่าแก้มือ) — ธีมเริ่มต้น (black-purple) อยู่ใน tokens.css
 * มืด: เปลี่ยนพื้นผิว + สีปุ่มหลัก · สว่าง: กลับสเกลตัวอักษร/เส้น และกลับสเกล --color-white/zinc ของ Tailwind
 */
`;
fs.writeFileSync("app/styles/themes.css", header + T.map((t) => (t.dark ? darkBlock(t) : lightBlock(t))).join("\n\n") + "\n" + fs.readFileSync(__dirname + "/themes-static.css", "utf8"));

const ts = `/**
 * รายการธีม (สร้างจาก scripts/themes/gen-themes.js — อย่าแก้มือ) — colors/bgColor ใช้วาดการ์ดตัวอย่างใน ThemeCustomizerModal
 * ค่า token จริงอยู่ใน app/styles/themes.css
 */
export const DEFAULT_THEME = "black-purple";
export const THEME_STORAGE_KEY = "themeColor";

export interface ThemeOption {
  key: string;
  name: string;
  isDark: boolean;
  colors: string[];
  bgColor: string;
}

export const THEMES: ThemeOption[] = ${JSON.stringify(
  [
    { key: "black-purple", name: "Black Purple", isDark: true, colors: ["#4a1fc4", "#0d1527", "#1383b8"], bgColor: "#090909" },
    ...T.map((t) => ({ key: t.key, name: t.name, isDark: t.dark, colors: t.colors, bgColor: t.bg })),
  ],
  null,
  2
)};

export const THEME_KEYS: string[] = THEMES.map((t) => t.key);
export const LIGHT_THEME_KEYS: string[] = THEMES.filter((t) => !t.isDark).map((t) => t.key);
`;
fs.writeFileSync("lib/themes.ts", ts);
console.log("ok");
