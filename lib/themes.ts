/**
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

export const THEMES: ThemeOption[] = [
  {
    "key": "doom",
    "name": "Doom",
    "isDark": true,
    "colors": [
      "#171a1c",
      "#060809",
      "#c6ff0f"
    ],
    "bgColor": "#060809"
  },
  {
    "key": "matcha",
    "name": "Matcha",
    "isDark": false,
    "colors": [
      "#c8d5dc",
      "#f7f8fa",
      "#b8f817"
    ],
    "bgColor": "#ecf1f4"
  },
  {
    "key": "graphite",
    "name": "Graphite",
    "isDark": true,
    "colors": [
      "#171a1c",
      "#edf0f5",
      "#b7c1cd"
    ],
    "bgColor": "#090a0b"
  },
  {
    "key": "graphite-light",
    "name": "Graphite",
    "isDark": false,
    "colors": [
      "#35383e",
      "#f1f2f4",
      "#edf0f5"
    ],
    "bgColor": "#f1f2f4"
  },
  {
    "key": "navy",
    "name": "Navy",
    "isDark": true,
    "colors": [
      "#171a1c",
      "#fff0c8",
      "#ecc584"
    ],
    "bgColor": "#090f19"
  },
  {
    "key": "navy-light",
    "name": "Navy",
    "isDark": false,
    "colors": [
      "#123650",
      "#f2f6fa",
      "#fff0c8"
    ],
    "bgColor": "#f2f6fa"
  },
  {
    "key": "cosmic",
    "name": "Cosmic",
    "isDark": true,
    "colors": [
      "#171a1c",
      "#b9b1ff",
      "#749dff"
    ],
    "bgColor": "#0d0917"
  },
  {
    "key": "cosmic-light",
    "name": "Cosmic",
    "isDark": false,
    "colors": [
      "#4831b4",
      "#f5f3ff",
      "#b9b1ff"
    ],
    "bgColor": "#f5f3ff"
  },
  {
    "key": "fjord",
    "name": "Fjord",
    "isDark": true,
    "colors": [
      "#13253b",
      "#194776",
      "#84d8ff"
    ],
    "bgColor": "#060f1d"
  },
  {
    "key": "fjord-light",
    "name": "Fjord",
    "isDark": false,
    "colors": [
      "#155283",
      "#edf6ff",
      "#84d8ff"
    ],
    "bgColor": "#edf6ff"
  },
  {
    "key": "mulberry",
    "name": "Mulberry",
    "isDark": true,
    "colors": [
      "#301d2d",
      "#692948",
      "#ffacc7"
    ],
    "bgColor": "#190d19"
  },
  {
    "key": "mulberry-light",
    "name": "Mulberry",
    "isDark": false,
    "colors": [
      "#872952",
      "#fff1f5",
      "#ffacc7"
    ],
    "bgColor": "#fff1f5"
  },
  {
    "key": "terracotta",
    "name": "Terracotta",
    "isDark": true,
    "colors": [
      "#30201b",
      "#703c29",
      "#ffb17b"
    ],
    "bgColor": "#180f0d"
  },
  {
    "key": "terracotta-light",
    "name": "Terracotta",
    "isDark": false,
    "colors": [
      "#893914",
      "#fff4e9",
      "#ffb17b"
    ],
    "bgColor": "#fff4e9"
  },
  {
    "key": "lagoon",
    "name": "Lagoon",
    "isDark": true,
    "colors": [
      "#102c2d",
      "#105254",
      "#64efd2"
    ],
    "bgColor": "#061616"
  },
  {
    "key": "lagoon-light",
    "name": "Lagoon",
    "isDark": false,
    "colors": [
      "#00635c",
      "#ecfaf5",
      "#64efd2"
    ],
    "bgColor": "#ecfaf5"
  },
  {
    "key": "iris",
    "name": "Iris",
    "isDark": true,
    "colors": [
      "#211d39",
      "#453883",
      "#c4b0ff"
    ],
    "bgColor": "#100e20"
  },
  {
    "key": "iris-light",
    "name": "Iris",
    "isDark": false,
    "colors": [
      "#56409c",
      "#f4f1ff",
      "#c4b0ff"
    ],
    "bgColor": "#f4f1ff"
  },
  {
    "key": "crimson",
    "name": "Crimson",
    "isDark": true,
    "colors": [
      "#311220",
      "#a51036",
      "#ff546d"
    ],
    "bgColor": "#18060e"
  },
  {
    "key": "crimson-light",
    "name": "Crimson",
    "isDark": false,
    "colors": [
      "#c00836",
      "#fff2f4",
      "#ff546d"
    ],
    "bgColor": "#fff2f4"
  },
  {
    "key": "gold",
    "name": "Gold",
    "isDark": true,
    "colors": [
      "#30230f",
      "#926100",
      "#ffcf24"
    ],
    "bgColor": "#170f03"
  },
  {
    "key": "gold-light",
    "name": "Gold",
    "isDark": false,
    "colors": [
      "#775000",
      "#fff9e7",
      "#ffcf24"
    ],
    "bgColor": "#fff9e7"
  },
  {
    "key": "orange",
    "name": "Orange",
    "isDark": true,
    "colors": [
      "#361c0f",
      "#b73d04",
      "#ff8524"
    ],
    "bgColor": "#1a0b04"
  },
  {
    "key": "orange-light",
    "name": "Orange",
    "isDark": false,
    "colors": [
      "#b73700",
      "#fff4e9",
      "#ff8524"
    ],
    "bgColor": "#fff4e9"
  }
];

export const THEME_KEYS: string[] = THEMES.map((t) => t.key);
export const LIGHT_THEME_KEYS: string[] = THEMES.filter((t) => !t.isDark).map((t) => t.key);
