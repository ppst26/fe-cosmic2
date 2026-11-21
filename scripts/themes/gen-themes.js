/**
 * ตัวสร้างธีม — รัน: node scripts/themes/gen-themes.js (จาก root โปรเจกต์ไหนก็ได้ ไม่ต้องติดตั้งอะไรเพิ่ม)
 * เขียนทับ 2 ไฟล์: app/styles/themes.css และ lib/themes.ts — ห้ามแก้สองไฟล์นั้นมือ ให้แก้ที่นี่แล้วรันใหม่
 * กฎ CSS ที่ใช้ร่วมทุกธีมอยู่ใน scripts/themes/themes-static.css (ถูกต่อท้าย themes.css อัตโนมัติ)
 * ดูคู่มือ: docs/THEME-SWITCH-GUIDE.md
 */
const fs = require("fs");
const path = require("path");
const { loadSharedPresets, extraTokens } = require("./lib/shared-presets");
process.chdir(path.resolve(__dirname, "../.."));

// สีตัวอย่าง (colors/bgColor) มาจาก array ใน setTheme ของ demo-legend-pro
// page/nav/card/card2/inner = พื้นผิว · ps/pe = ปุ่มหลักเริ่ม/จบ · accent = สีเน้น · on = ตัวอักษรบนปุ่ม
const DARK_SURF = { // thunder-x / sanim
  page: "#06070a", nav: "#0b0d11", card: "#17181b", card2: "#121316", inner: "#202020",
};
const T = [
  { key: "thunder-x", name: "Thunder X", dark: true, colors: ["#202020", "#0b0d11", "#ffd600"], bg: "#0c0303", ...DARK_SURF, ps: "#ffd600", pe: "#d9a800", accent: "#ffd600", on: "#111111" },
  { key: "sanim", name: "Sanim", dark: true, colors: ["#202020", "#0b0d11", "#df6709"], bg: "#0c0303", ...DARK_SURF, ps: "#df6709", pe: "#b34f00", accent: "#df6709", on: "#ffffff" },
  { key: "gatsby", name: "Gatsby", dark: true, colors: ["#101421", "#002830", "#fef1cf"], bg: "#000000", page: "#04060b", nav: "#0a0d18", card: "#101421", card2: "#0c101b", inner: "#0b2229", ps: "#fef1cf", pe: "#e2c98f", accent: "#fef1cf", on: "#1a1405" },
  { key: "emerald-night", name: "Emerald Night", dark: true, colors: ["#0f5c43", "#052e22", "#34d399"], bg: "#040b09", page: "#040b09", nav: "#07130f", card: "#0d1c17", card2: "#0a1612", inner: "#12271f", accent: "#34d399" },
  { key: "crimson-noir", name: "Crimson Noir", dark: true, colors: ["#9f1239", "#4c0519", "#fb7185"], bg: "#0b0506", page: "#0b0506", nav: "#14080a", card: "#1d0d10", card2: "#170a0c", inner: "#261216", accent: "#fb7185" },
  { key: "ocean-deep", name: "Ocean Deep", dark: true, colors: ["#0e5a8a", "#052a45", "#38bdf8"], bg: "#03080d", page: "#03080d", nav: "#061018", card: "#0b1a26", card2: "#08141e", inner: "#102536", accent: "#38bdf8" },
  { key: "graphite", name: "Graphite", dark: true, colors: ["#2b3038", "#0e1013", "#e2e8f0"], bg: "#07080a", page: "#07080a", nav: "#0e1013", card: "#16191d", card2: "#121418", inner: "#1e2228", accent: "#e2e8f0" },
  { key: "orchid", name: "Orchid", dark: true, colors: ["#a21caf", "#4a044e", "#e879f9"], bg: "#0c0610", page: "#0c0610", nav: "#150a1b", card: "#1e1026", card2: "#190d20", inner: "#281634", accent: "#e879f9" },
];

// บทบาทสี: ga→gb ไล่สี header/footer/หัวการ์ด · icon/outline = ไอคอน+ขอบปุ่ม · action = ปุ่มหลัก (ฝาก/ถอน) · active = แท็บ active/line tab
const ROLES = {
  "thunder-x": { ga: "#202020", gb: "#0b0d11", icon: "#ffd600", action: "#ffd600", at: "#111111", active: "#ffd600", act: "#111111" },
  sanim: { ga: "#202020", gb: "#0b0d11", icon: "#df6709", action: "#df6709", at: "#ffffff", active: "#df6709", act: "#ffffff" },
  gatsby: { ga: "#101421", gb: "#002830", icon: "#fef1cf", action: "#fef1cf", at: "#1a1405", active: "#fef1cf", act: "#1a1405" },
  "emerald-night": { ga: "#0f5c43", gb: "#052e22", icon: "#6ee7b7", action: "#34d399", at: "#03241a", active: "#0f766e", act: "#ffffff" },
  "crimson-noir": { ga: "#9f1239", gb: "#4c0519", icon: "#fda4af", action: "#fb7185", at: "#2a0309", active: "#be123c", act: "#ffffff" },
  "ocean-deep": { ga: "#0e5a8a", gb: "#052a45", icon: "#7dd3fc", action: "#38bdf8", at: "#04202f", active: "#0369a1", act: "#ffffff" },
  "graphite": { ga: "#2b3038", gb: "#0e1013", icon: "#cbd5e1", action: "#e2e8f0", at: "#0f172a", active: "#475569", act: "#ffffff" },
  "orchid": { ga: "#a21caf", gb: "#4a044e", icon: "#f0abfc", action: "#e879f9", at: "#2e0430", active: "#a21caf", act: "#ffffff" },
};
for (const t of T) Object.assign(t, ROLES[t.key], { group: "gradient", style: "mono", glow: true });

// พื้นหลังหลังสุดอ่อนลง ~7% (การ์ด/ช่องยกขึ้นน้อยกว่า เพื่อให้ page < card ยังห่างกัน เลเยอร์ไม่กลืน) — เฉพาะพรีเซ็ตเดิม พรีเซ็ตกลางกำหนดค่าเองใน presets.shared.json
const lift = (hex, p) => {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (255 - v) * p));
  return "#" + ch.map((v) => v.toString(16).padStart(2, "0")).join("");
};
for (const t of T) {
  t.page = lift(t.page, 0.07);
  t.nav = lift(t.nav, 0.05);
  t.card = lift(t.card, 0.05);
  t.card2 = lift(t.card2, 0.045);
  t.inner = lift(t.inner, 0.04);
}

// preset กลาง (solid / gradient) — scripts/themes/presets.shared.json (ไฟล์เดียวกันทุกโปรเจกต์)
const shared = loadSharedPresets(__dirname);
// bp ใช้ ps/pe = ปุ่มหลัก — preset กลางใช้สี action
// bp ใช้ --t-ga/--t-gb เป็นสี chrome โดยตรง (พื้น panel ใช้ token bg-* ที่เข้มอยู่แล้ว) → พรีเซ็ตพาสเทลใช้ค่า chrome จริง (cga/cgb) ไม่ใช้เฉดเข้ม
T.push(...shared.rows.map((r) => ({ ...r, ga: r.cga, gb: r.cgb, ps: r.action, pe: r.action, on: r.at })));
if (process.env.THEME_REPORT) console.table(shared.report);

const mix = (a, pa, b) => `color-mix(in srgb, ${a} ${pa}%, ${b})`;

function common(t) {
  let css = `  --t-ps: ${t.action};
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
  const extra = extraTokens(t);
  if (t.glow === false) extra.push("--t-page-glow: 0;");
  if (t.group === "solid") {
    // solid = ปุ่ม/แท็บเรียบสีเดียว (ไม่ไล่เข้มลง)
    extra.push(
      "--t-pe: var(--t-ps);",
      "--primary-glow-blue: transparent;",
      "--tab-active-bg: linear-gradient(var(--t-active), var(--t-active));",
      "--chrome-bg: linear-gradient(var(--t-ga), var(--t-ga));",
    );
  }
  return extra.length ? css + "\n  " + extra.join("\n  ") : css;
}

/** แถบหมวดเกม (desktop CategoryNav + sidebar มือถือ .tab-btn--sidebar) ตามสี rail ของ preset กลาง — ธีมเดิมไม่มี rail จึงไม่ได้กฎนี้ */
function railRules(t) {
  if (!t.rail) return "";
  const k = `[data-theme="${t.key}"]`;
  const d = `html${k}[data-mode="dark"]:not([data-none])`;
  return `
${d} .category-nav-desktop {
  background: var(--t-rail-bg);
  border-top-color: transparent;
  border-bottom-color: transparent;
}
${d} .category-nav-desktop__item {
  color: var(--t-rail-fg);
}
${d} .category-nav-desktop__item:hover {
  color: var(--t-rail-fg);
  background: var(--t-rail-item-bg);
}
${d} .category-nav-desktop__item.is-active {
  color: var(--t-rail-active-fg);
  background: var(--t-rail-active-bg);
}
${d} .category-nav-desktop__glow {
  display: none;
}
${d} .category-nav-desktop__indicator {
  background: var(--t-rail-active-fg);
}
html${k} .tab-btn--sidebar {
  background: var(--t-rail-item-bg);
  color: var(--t-rail-fg);
  border-color: transparent;
}
html${k} .tab-btn--sidebar .label {
  color: var(--t-rail-fg);
}
html${k} .tab-btn--sidebar.active {
  background: var(--t-rail-active-bg);
  border-color: transparent;
}
html${k} .tab-btn--sidebar.active .label,
html${k} .tab-btn--sidebar.active .icon {
  color: var(--t-rail-active-fg);
}`;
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
fs.writeFileSync("app/styles/themes.css", header + T.map((t) => (t.dark ? darkBlock(t) : lightBlock(t))).join("\n\n") + "\n" + fs.readFileSync(__dirname + "/themes-static.css", "utf8") + "\n/* ---- แถบหมวดเกมของ preset กลาง (solid / duo) — สร้างจาก presets.shared.json ---- */" + T.map(railRules).join("\n") + "\n");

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
  /** solid = navbar เรียบ · gradient = ไล่สี */
  group: "solid" | "gradient";
  /** solid: tonal | complementary · gradient: mono | duo */
  style: "tonal" | "complementary" | "mono" | "duo";
  colors: string[];
  bgColor: string;
}

export const THEMES: ThemeOption[] = ${JSON.stringify(
  [
    { key: "black-purple", name: "Black Purple", isDark: true, group: "gradient", style: "mono", colors: ["#4a1fc4", "#0d1527", "#1383b8"], bgColor: "#090909" },
    ...T.map((t) => ({ key: t.key, name: t.name, isDark: t.dark, group: t.group, style: t.style, colors: t.colors, bgColor: t.bg })),
  ],
  null,
  2
)};

export const THEME_KEYS: string[] = THEMES.map((t) => t.key);
export const LIGHT_THEME_KEYS: string[] = THEMES.filter((t) => !t.isDark).map((t) => t.key);
`;
fs.writeFileSync("lib/themes.ts", ts);
console.log("ok");
