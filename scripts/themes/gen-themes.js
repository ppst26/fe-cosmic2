/**
 * ตัวสร้างธีม — รัน: node scripts/themes/gen-themes.js (จาก root โปรเจกต์ไหนก็ได้ ไม่ต้องติดตั้งอะไรเพิ่ม)
 * เขียนทับ app/styles/themes.css, app/styles/lobby-palettes.css และ lib/themes.ts — ห้ามแก้ไฟล์ที่สร้างด้วยมือ ให้แก้ที่นี่แล้วรันใหม่
 * กฎ CSS ที่ใช้ร่วมทุกธีมอยู่ใน scripts/themes/themes-static.css (ถูกต่อท้าย themes.css อัตโนมัติ)
 * ดูคู่มือ: docs/THEME-SWITCH-GUIDE.md
 */
const fs = require("fs");
const path = require("path");
process.chdir(path.resolve(__dirname, "../.."));

const T = [
  { key: "doom", name: "Doom", dark: true, colors: ["#171a1c", "#060809", "#c6ff0f"], bg: "#060809", page: "#060809", nav: "#141719", card: "#171a1c", card2: "#0e1012", inner: "#1c2022", accent: "#c4fc20",
    ga: "#141719", gb: "#07090a", icon: "#c4fc20", action: "#c6ff0f", at: "#101302", active: "#c6ff0f", act: "#101302" },
  { key: "matcha", name: "Matcha", dark: false, glow: false,
    colors: ["#c8d5dc", "#f7f8fa", "#b8f817"], bg: "#ecf1f4", ga: "#14231a", gb: "#203b21",
    icon: "#416e00", action: "#b8f817", at: "#0b1205", active: "#356500", act: "#ffffff", accent: "#356500"
  },
];

// Each pair shares an accent. Dark navigation uses the neutral frame in cm2-lobby.css.
const pairs = [
  // key, name, night, panel, raised, artwork, action, daylight, light accent
  ["graphite", "Graphite", "#090a0b", "#171a1c", "#252e37", "#101215", "#edf0f5", "#f1f2f4", "#35383e"],
  ["navy", "Navy", "#090f19", "#171a1c", "#252e37", "#032c36", "#fff0c8", "#f2f6fa", "#123650"],
  ["cosmic", "Cosmic", "#0d0917", "#171a1c", "#252e37", "#3b24b5", "#b9b1ff", "#f5f3ff", "#4831b4"],
  ["fjord", "Fjord", "#060f1d", "#13253b", "#203750", "#194776", "#84d8ff", "#edf6ff", "#155283"],
  ["mulberry", "Mulberry", "#190d19", "#301d2d", "#46263e", "#692948", "#ffacc7", "#fff1f5", "#872952"],
  ["terracotta", "Terracotta", "#180f0d", "#30201b", "#493129", "#703c29", "#ffb17b", "#fff4e9", "#893914"],
  ["lagoon", "Lagoon", "#061616", "#102c2d", "#1b4140", "#105254", "#64efd2", "#ecfaf5", "#00635c"],
  ["iris", "Iris", "#100e20", "#211d39", "#342e53", "#453883", "#c4b0ff", "#f4f1ff", "#56409c"],
  ["crimson", "Crimson", "#18060e", "#311220", "#4b1b2c", "#a51036", "#ff546d", "#fff2f4", "#c00836"],
  ["gold", "Gold", "#170f03", "#30230f", "#473418", "#926100", "#ffcf24", "#fff9e7", "#775000"],
  ["orange", "Orange", "#1a0b04", "#361c0f", "#502713", "#b73d04", "#ff8524", "#fff4e9", "#b73700"],
];
// Use Doom's neutral surfaces. Only the action, icon and artwork carry the accent.
const doomAccents = {
  graphite: { start: "#ffffff", end: "#b7c1cd" },
  navy: { start: "#fff9e6", end: "#ecc584" },
  cosmic: { start: "#d6c7ff", end: "#749dff" },
};
// Keep bright accents for icons and flat badges. These deeper fills need their own ink.
const warmPrimary = {
  crimson: { start: "#d21a43", mid: "#b60732", end: "#810827", ink: "#ffffff" },
  gold: { start: "#ffdd63", mid: "#f6b919", end: "#c88905", ink: "#170f03" },
  orange: { start: "#c54906", mid: "#ad3600", end: "#812300", ink: "#ffffff" },
};
for (const [key, name, night, card, inner, gb, action, daylight, accent] of pairs) {
  const shared = { paired: true, name, ga: night, gb, action, at: night };
  T.push(
    { ...shared, key, dark: true, colors: doomAccents[key] ? [card, action, doomAccents[key].end] : [card, gb, action], bg: night, page: night,
      nav: card, card, card2: doomAccents[key] ? "#0e1012" : night, inner, accent: action, icon: action, active: action, act: night },
    { ...shared, key: key + "-light", dark: false, glow: false, colors: [accent, daylight, action],
      bg: daylight, icon: accent, active: accent, act: "#ffffff", accent },
  );
}

const mix = (a, pa, b) => `color-mix(in srgb, ${a} ${pa}%, ${b})`;

// Independent neutral ramps keep large surfaces quieter than actions and artwork.
// Panel highlight / body / base, tile highlight, row, control, outline.
const surfaces = {
  doom: ["#293237", "#161d20", "#0d1214", "#383f40", "#292f30", "#20282c", "#596467"],
  "graphite-light": ["#ffffff", "#fbfbfc", "#f3f4f6", "#f7f8fa", "#e9eaec", "#e5e7ea", "#c4c8ce"],
  "navy-light": ["#ffffff", "#fbfcfe", "#eff3f8", "#f6f9fd", "#e8eef5", "#e1e9f2", "#b3c6d8"],
  "cosmic-light": ["#ffffff", "#fcfaff", "#f3f1ff", "#f8f6ff", "#efecfa", "#eae6fa", "#c2bae3"],
  fjord: ["#293643", "#161f29", "#0d141d", "#405163", "#2a3847", "#1c2937", "#5b758b"],
  mulberry: ["#392c36", "#241a22", "#180f16", "#57434f", "#3d2e38", "#2e212a", "#886478"],
  terracotta: ["#39302b", "#251e1a", "#171210", "#58483e", "#40332c", "#2c231e", "#886e5e"],
  lagoon: ["#253939", "#142323", "#0b1616", "#3a5553", "#253d3b", "#182c2b", "#557c78"],
  iris: ["#322f42", "#1e1c2b", "#12111d", "#4b4762", "#353249", "#262438", "#736c93"],
  crimson: ["#39212b", "#23141d", "#180c12", "#603044", "#432233", "#321c27", "#89465f"],
  gold: ["#383126", "#221d14", "#17130e", "#544630", "#3c301e", "#2d2419", "#846b43"],
  orange: ["#3d2c23", "#261b14", "#1a100b", "#603822", "#452615", "#332116", "#955537"],
  matcha: ["#ffffff", "#fbfcfd", "#f4f6f8", "#f7f8fa", "#eef1f3", "#e7edf0", "#c5d2dc"],
  "fjord-light": ["#ffffff", "#fafcff", "#f1f6fb", "#f5f9fd", "#e8f0f8", "#e2ecf6", "#b9cddd"],
  "mulberry-light": ["#ffffff", "#fffafc", "#fbf3f6", "#fdf7fa", "#f4ebf0", "#f4e5ed", "#dbc1ce"],
  "terracotta-light": ["#ffffff", "#fffdfa", "#faf5f0", "#fdf9f5", "#f5ede6", "#f4e8df", "#dac7b7"],
  "lagoon-light": ["#ffffff", "#f9fdfc", "#f1f8f6", "#f4faf9", "#e7f1ee", "#e1eeea", "#b5d0ca"],
  "crimson-light": ["#ffffff", "#fffafb", "#fcf4f6", "#fff8fa", "#f9eaee", "#f7e4ea", "#e2bbc5"],
  "gold-light": ["#ffffff", "#fffdf6", "#fbf6e9", "#fffbec", "#f7f0d6", "#f7eecd", "#e1ce96"],
  "orange-light": ["#ffffff", "#fffcf8", "#fcf4ed", "#fff8f0", "#fcedde", "#fce9d8", "#eac3a2"],
  "iris-light": ["#ffffff", "#fcfbff", "#f5f3fc", "#f8f7fc", "#edebf6", "#ebe7f7", "#c9c3de"],
};

// Use the approved Fjord neutrals across paired dark themes, independent of the accent.
const darkFrame = T.find((theme) => theme.key === "fjord");

function cardTokens(t) {
  // Large panels follow Doom / Matcha. Keep the full tint on smaller controls.
  const reference = t.dark ? surfaces.doom : surfaces.matcha;
  const [top, body, base, shine, raised, control, edge] = doomAccents[t.key] ? reference : surfaces[t.key].map((color, i) =>
    t.paired && (i < 3 || i === 6) ? mix(reference[i], t.dark ? 90 : 80, t.dark ? surfaces[darkFrame.key][i] : color) : color
  );
  return `
  --cm-panel: linear-gradient(153deg, ${top}, ${body} 35%, ${base} 82%);
  --cm-edge: linear-gradient(145deg, ${edge}, ${mix(edge, 50, "white")} 16%, ${mix(edge, 36, body)} 48%, ${mix(edge, 68, body)});
  --cm-tile: linear-gradient(152deg, ${mix(shine, 78, control)}, ${t.dark ? control : mix(control, 62, edge)} 40%, ${t.dark ? mix(control, 45, base) : mix(control, 44, edge)} 86%);
  --cm-inner-edge: linear-gradient(145deg, ${edge}, ${mix(edge, 34, control)}, ${mix(edge, 76, control)});
  --cm-row: ${t.dark ? mix(base, 66, "black") : mix(raised, 85, "white")};
  --cm-row-hover: ${t.dark ? control : edge};`;
}

function lobbyTokens(t) {
  if (!t.paired) return "";
  const ramp = doomAccents[t.key];
  const warm = warmPrimary[t.key];
  const primary = warm
    ? `linear-gradient(162deg, ${warm.start}, ${warm.mid} 48%, ${warm.end})`
    : ramp
      ? `linear-gradient(170deg, ${ramp.start}, var(--t-action) 48%, ${ramp.end})`
      : `linear-gradient(165deg, ${mix(t.action, 86, "white")}, ${mix(t.action, 90, t.gb)} 54%, ${mix(t.action, t.dark ? 75 : 70, t.gb)})`;
  const light = t.dark ? "" : `
  --text-primary:var(--t-ga);
  --text-secondary:color-mix(in srgb,var(--t-ga) 68%,white);
  --bg-app-deep:color-mix(in srgb,var(--t-active) 10%,white);
  --bg-surface:color-mix(in srgb,#fbfcfd 98%,var(--t-active));
  --bg-surface-2:color-mix(in srgb,#edf1f3 97%,var(--t-active));
  --bg-input:var(--bg-app-deep);
  --card-solid:var(--bg-surface);
  --card-solid-2:var(--bg-surface-2);
  --inner-card-gray:color-mix(in srgb,var(--t-active) 16%,white);
  --inner-card-gray-border:color-mix(in srgb,var(--t-active) 28%,white);
  --surface-border:color-mix(in srgb,var(--t-active) 18%,transparent);
  --bg-nav: var(--bg-surface);
  --surface-4: var(--inner-card-gray);
  --surface-active: ${mix(t.active, 22, "white")};`;
  return `
  --text-primary:#fafaff;
  --text-secondary:color-mix(in srgb,var(--t-gb) 28%,white);
  --surface-border:#ffffff1f;
  --primary-gradient: ${primary};
  --text-muted:var(--text-secondary);
  --semantic-muted:var(--text-secondary);
  --semantic-emphasis:var(--text-primary);
  --page-ambient:linear-gradient(155deg,var(--bg-app),var(--bg-app-deep));
${t.dark ? `  --bg-surface: ${ramp ? t.card : mix("#171a1c", 92, darkFrame.card)};
  --bg-surface-2: ${ramp ? t.card2 : mix("#0e1012", 92, darkFrame.card2)};
  --card-solid: var(--bg-surface);
  --card-solid-2: var(--bg-surface-2);
  --bg-nav: var(--bg-surface);
` : ""}  --cm-offer: ${ramp
    ? `linear-gradient(140deg, ${mix(t.gb, 38, "#263137")}, #101518 58%, ${mix(ramp.end, 40, "#101518")})`
    : `linear-gradient(135deg, ${t.gb}, ${t.ga} 62%, ${mix(t.gb, 62, t.action)})`};
  --surface-glass: ${mix("var(--bg-surface)", 92, "transparent")};
  --surface-gradient: var(--cm-panel);
  --surface-hover: var(--surface-4);
  --surface-selected: var(--surface-active);${light}`;
}

function common(t) {
  const css = `  --t-ps: ${t.action};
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
  --primary-text: ${warmPrimary[t.key]?.ink ?? t.at};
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
  return css + (t.glow === false ? "\n  --t-page-glow: 0;" : "");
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
  --surface-active: ${mix(t.card2, 78, t.action)};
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
  --bg-app: ${t.bg};
  --action-fill: linear-gradient(165deg, ${mix(t.action, 72, "white")}, ${t.action} 54%, ${mix(t.action, 76, t.gb)});
  --tab-active-bg: linear-gradient(180deg, ${t.active}, ${mix(t.active, 84, "black")});
${common(t)}
}`;
}

const header = `/**
 * Themes — สลับด้วย <html data-theme="key"> (ดู lib/theme.ts)
 * ไฟล์นี้สร้างจาก scripts/themes/gen-themes.js (อย่าแก้มือ) — ธีม black-purple อยู่ใน tokens.css
 * มืด: เปลี่ยนพื้นผิว + สีปุ่มหลัก · สว่าง: กลับสเกลตัวอักษร/เส้น และกลับสเกล --color-white/zinc ของ Tailwind
 */
`;
// Load lobby palettes directly so updates don't depend on Tailwind's nested CSS imports.
fs.writeFileSync("app/styles/lobby-palettes.css", header + T.map((t) =>
  `html[data-theme="${t.key}"][data-mode] {${lobbyTokens(t)}${cardTokens(t)}\n}`
).join("\n\n") + "\n");

fs.writeFileSync("app/styles/themes.css", header + T.map((t) => (t.dark ? darkBlock(t) : lightBlock(t))).join("\n\n") + "\n" + fs.readFileSync(__dirname + "/themes-static.css", "utf8").trimEnd() + "\n");

const ts = `/**
 * รายการธีม (สร้างจาก scripts/themes/gen-themes.js — อย่าแก้มือ) — colors/bgColor ใช้วาดการ์ดตัวอย่างใน ThemeCustomizerModal
 * ค่า token จริงอยู่ใน app/styles/themes.css
 */
export const DEFAULT_THEME = "doom";
export const THEME_STORAGE_KEY = "themeColor";

export interface ThemeOption {
  key: string;
  name: string;
  isDark: boolean;
  colors: string[];
  bgColor: string;
}

export const THEMES: ThemeOption[] = ${JSON.stringify(
  T.map((t) => ({ key: t.key, name: t.name, isDark: t.dark, colors: t.colors, bgColor: t.bg })),
  null,
  2
)};

export const THEME_KEYS: string[] = THEMES.map((t) => t.key);
export const LIGHT_THEME_KEYS: string[] = THEMES.filter((t) => !t.isDark).map((t) => t.key);
`;
fs.writeFileSync("lib/themes.ts", ts);
console.log("ok");
