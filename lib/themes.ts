/**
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

export const THEMES: ThemeOption[] = [
  {
    "key": "black-purple",
    "name": "Black Purple",
    "isDark": true,
    "group": "gradient",
    "style": "mono",
    "colors": [
      "#4a1fc4",
      "#0d1527",
      "#1383b8"
    ],
    "bgColor": "#090909"
  },
  {
    "key": "thunder-x",
    "name": "Thunder X",
    "isDark": true,
    "group": "gradient",
    "style": "mono",
    "colors": [
      "#202020",
      "#0b0d11",
      "#ffd600"
    ],
    "bgColor": "#0c0303"
  },
  {
    "key": "dark-navy-blue",
    "name": "Dark Navy Blue",
    "isDark": true,
    "group": "gradient",
    "style": "mono",
    "colors": [
      "#1e3a8a",
      "#0b1a45",
      "#60a5fa"
    ],
    "bgColor": "#040813"
  },
  {
    "key": "sanim",
    "name": "Sanim",
    "isDark": true,
    "group": "gradient",
    "style": "mono",
    "colors": [
      "#202020",
      "#0b0d11",
      "#df6709"
    ],
    "bgColor": "#0c0303"
  },
  {
    "key": "gatsby",
    "name": "Gatsby",
    "isDark": true,
    "group": "gradient",
    "style": "mono",
    "colors": [
      "#101421",
      "#002830",
      "#fef1cf"
    ],
    "bgColor": "#000000"
  },
  {
    "key": "wisdom",
    "name": "Wisdom",
    "isDark": true,
    "group": "gradient",
    "style": "mono",
    "colors": [
      "#772639",
      "#400A1A",
      "#E6E6E6"
    ],
    "bgColor": "#0C0303"
  },
  {
    "key": "midnight-violet",
    "name": "Midnight Violet",
    "isDark": true,
    "group": "gradient",
    "style": "mono",
    "colors": [
      "#4c1d95",
      "#1e0b45",
      "#a78bfa"
    ],
    "bgColor": "#08060f"
  },
  {
    "key": "emerald-night",
    "name": "Emerald Night",
    "isDark": true,
    "group": "gradient",
    "style": "mono",
    "colors": [
      "#0f5c43",
      "#052e22",
      "#34d399"
    ],
    "bgColor": "#040b09"
  },
  {
    "key": "crimson-noir",
    "name": "Crimson Noir",
    "isDark": true,
    "group": "gradient",
    "style": "mono",
    "colors": [
      "#9f1239",
      "#4c0519",
      "#fb7185"
    ],
    "bgColor": "#0b0506"
  },
  {
    "key": "ocean-deep",
    "name": "Ocean Deep",
    "isDark": true,
    "group": "gradient",
    "style": "mono",
    "colors": [
      "#0e5a8a",
      "#052a45",
      "#38bdf8"
    ],
    "bgColor": "#03080d"
  },
  {
    "key": "royal-gold",
    "name": "Royal Gold",
    "isDark": true,
    "group": "gradient",
    "style": "mono",
    "colors": [
      "#5a4310",
      "#231a05",
      "#fbbf24"
    ],
    "bgColor": "#0a0804"
  },
  {
    "key": "ember",
    "name": "Ember",
    "isDark": true,
    "group": "gradient",
    "style": "mono",
    "colors": [
      "#c2410c",
      "#5a1d06",
      "#fb923c"
    ],
    "bgColor": "#0b0603"
  },
  {
    "key": "graphite",
    "name": "Graphite",
    "isDark": true,
    "group": "gradient",
    "style": "mono",
    "colors": [
      "#2b3038",
      "#0e1013",
      "#e2e8f0"
    ],
    "bgColor": "#07080a"
  },
  {
    "key": "orchid",
    "name": "Orchid",
    "isDark": true,
    "group": "gradient",
    "style": "mono",
    "colors": [
      "#a21caf",
      "#4a044e",
      "#e879f9"
    ],
    "bgColor": "#0c0610"
  },
  {
    "key": "venom",
    "name": "Venom",
    "isDark": true,
    "group": "gradient",
    "style": "mono",
    "colors": [
      "#3f6212",
      "#1a2e05",
      "#a3e635"
    ],
    "bgColor": "#060a04"
  },
  {
    "key": "nebula",
    "name": "Nebula",
    "isDark": true,
    "group": "gradient",
    "style": "mono",
    "colors": [
      "#3730a3",
      "#1e1b4b",
      "#818cf8"
    ],
    "bgColor": "#05060f"
  },
  {
    "key": "solid-violet",
    "name": "Violet Solid",
    "isDark": true,
    "group": "solid",
    "style": "tonal",
    "colors": [
      "#2a1660",
      "#4527a0",
      "#a78bfa"
    ],
    "bgColor": "#0a0a0b"
  },
  {
    "key": "solid-teal",
    "name": "Teal Solid",
    "isDark": true,
    "group": "solid",
    "style": "tonal",
    "colors": [
      "#0b3b3a",
      "#0f766e",
      "#2dd4bf"
    ],
    "bgColor": "#0a0a0b"
  },
  {
    "key": "solid-rose",
    "name": "Rose Solid",
    "isDark": true,
    "group": "solid",
    "style": "tonal",
    "colors": [
      "#5b1230",
      "#be185d",
      "#f472b6"
    ],
    "bgColor": "#0a0a0b"
  },
  {
    "key": "solid-azure",
    "name": "Azure Solid",
    "isDark": true,
    "group": "solid",
    "style": "tonal",
    "colors": [
      "#0c2a5c",
      "#1d4ed8",
      "#60a5fa"
    ],
    "bgColor": "#0a0a0b"
  },
  {
    "key": "solid-violet-gold",
    "name": "Violet + Gold",
    "isDark": true,
    "group": "solid",
    "style": "complementary",
    "colors": [
      "#3b1a7a",
      "#facc15",
      "#facc15"
    ],
    "bgColor": "#050506"
  },
  {
    "key": "solid-teal-coral",
    "name": "Teal + Coral",
    "isDark": true,
    "group": "solid",
    "style": "complementary",
    "colors": [
      "#0b4a47",
      "#fb7185",
      "#fb7185"
    ],
    "bgColor": "#050506"
  },
  {
    "key": "solid-navy-orange",
    "name": "Navy + Orange",
    "isDark": true,
    "group": "solid",
    "style": "complementary",
    "colors": [
      "#14306e",
      "#f97316",
      "#fb923c"
    ],
    "bgColor": "#0f0f11"
  },
  {
    "key": "solid-crimson-mint",
    "name": "Crimson + Mint",
    "isDark": true,
    "group": "solid",
    "style": "complementary",
    "colors": [
      "#6b0f2c",
      "#34d399",
      "#34d399"
    ],
    "bgColor": "#050506"
  },
  {
    "key": "grad-mocha",
    "name": "Mocha",
    "isDark": true,
    "group": "gradient",
    "style": "mono",
    "colors": [
      "#78350f",
      "#271405",
      "#e0b184"
    ],
    "bgColor": "#0a0a0b"
  },
  {
    "key": "grad-sakura",
    "name": "Sakura",
    "isDark": true,
    "group": "gradient",
    "style": "mono",
    "colors": [
      "#be185d",
      "#500724",
      "#f9a8d4"
    ],
    "bgColor": "#0a0a0b"
  },
  {
    "key": "grad-lagoon",
    "name": "Lagoon",
    "isDark": true,
    "group": "gradient",
    "style": "mono",
    "colors": [
      "#0f766e",
      "#042f2e",
      "#2dd4bf"
    ],
    "bgColor": "#0a0a0b"
  },
  {
    "key": "grad-sage",
    "name": "Sage",
    "isDark": true,
    "group": "gradient",
    "style": "mono",
    "colors": [
      "#4d6b57",
      "#1c2a21",
      "#a7c4a0"
    ],
    "bgColor": "#0a0a0b"
  },
  {
    "key": "duo-violet-gold",
    "name": "Violet → Gold",
    "isDark": true,
    "group": "gradient",
    "style": "duo",
    "colors": [
      "#4c1d95",
      "#2a1660",
      "#facc15"
    ],
    "bgColor": "#050506"
  },
  {
    "key": "duo-rose-orange",
    "name": "Rose → Orange (Pastel)",
    "isDark": true,
    "group": "gradient",
    "style": "duo",
    "colors": [
      "#fda4af",
      "#fed7aa",
      "#fdba74"
    ],
    "bgColor": "#0a0a0b"
  },
  {
    "key": "duo-mint-sky",
    "name": "Mint → Sky (Pastel)",
    "isDark": true,
    "group": "gradient",
    "style": "duo",
    "colors": [
      "#99f6e4",
      "#cffafe",
      "#5eead4"
    ],
    "bgColor": "#0f0f11"
  },
  {
    "key": "duo-lilac-peach",
    "name": "Lilac → Peach (Pastel)",
    "isDark": true,
    "group": "gradient",
    "style": "duo",
    "colors": [
      "#ddd6fe",
      "#ede9fe",
      "#fdba74"
    ],
    "bgColor": "#0a0a0b"
  }
];

export const THEME_KEYS: string[] = THEMES.map((t) => t.key);
export const LIGHT_THEME_KEYS: string[] = THEMES.filter((t) => !t.isDark).map((t) => t.key);
