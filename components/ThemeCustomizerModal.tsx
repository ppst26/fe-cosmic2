"use client";

import { usePresence } from "@/lib/usePresence";
import React from "react";
import { Crown } from "lucide-react";

interface ThemeOption {
  key: string;
  name: string;
  isDark: boolean;
  colors: string[];
  bgColor: string;
}

const THEMES: ThemeOption[] = [
  // Dark Themes
  {
    key: "black-purple",
    name: "Black Purple",
    isDark: true,
    colors: ["#ab4cff", "#ab4cff", "#ab4cff"],
    bgColor: "#090909",
  },
  {
    key: "thunder-x",
    name: "Thunder X",
    isDark: true,
    colors: ["#18212c", "#070c13", "#ffd600"],
    bgColor: "#0c0303",
  },
  {
    key: "dark-mix-berry",
    name: "Dark Mix Berry",
    isDark: true,
    colors: ["#ab4cff", "#ab4cff", "#ab4cff"],
    bgColor: "#0f0f12",
  },
  {
    key: "tron",
    name: "Tron",
    isDark: true,
    colors: ["#102993", "#0b121b", "#51b0ff"],
    bgColor: "#0c0303",
  },
  {
    key: "sanim",
    name: "Sanim",
    isDark: true,
    colors: ["#18212c", "#070c13", "#df6709"],
    bgColor: "#0c0303",
  },
  {
    key: "gatsby",
    name: "Gatsby",
    isDark: true,
    colors: ["#121a24", "#18212c", "#fef1cf"],
    bgColor: "#000000",
  },
  // Light Themes
  {
    key: "sunfire",
    name: "Sunfire",
    isDark: false,
    colors: ["#d9202e", "#99121d", "#ffd864"],
    bgColor: "#e4e4e4",
  },
  {
    key: "blue-syrah",
    name: "Blue Syrah",
    isDark: false,
    colors: ["#4ea8ff", "#0078ab", "#ffd864"],
    bgColor: "#e4e4e4",
  },
  {
    key: "good-witch",
    name: "Good Witch",
    isDark: false,
    colors: ["#5ed076", "#10943e", "#ffd864"],
    bgColor: "#e4e4e4",
  },
];

interface ThemeCustomizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeTheme: string;
  onSelectTheme: (key: string) => void;
}

export const ThemeCustomizerModal: React.FC<ThemeCustomizerModalProps> = ({
  isOpen,
  onClose,
  activeTheme,
  onSelectTheme,
}) => {
  const presence = usePresence(isOpen);
  if (!presence.render) return null;

  const darkThemes = THEMES.filter((t) => t.isDark);
  const lightThemes = THEMES.filter((t) => !t.isDark);

  return (
    <div data-presence={presence.state} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="m-dialog-panel relative w-full max-w-2xl border-0 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.8)] p-6 max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Crown className="h-5 w-5 text-[var(--purple-300)]" aria-hidden="true" />
            <h2 className="text-xl font-extrabold text-white tracking-wide">
              Legend Pro Themes
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors border-0"
          >
            ✕
          </button>
        </div>

        {/* Section: Dark Themes */}
        <div className="mt-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-4 rounded-full bg-purple-500" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-purple-300">
              Dark Themes (ธีมมืด)
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {darkThemes.map((theme) => {
              const isSelected = activeTheme === theme.key;
              return (
                <div
                  key={theme.key}
                  onClick={() => onSelectTheme(theme.key)}
                  className={`group relative rounded-[16px] border-0 overflow-hidden cursor-pointer transition-all duration-200 ${
                    isSelected
                      ? "ring-2 ring-purple-400"
                      : "hover:scale-[1.02]"
                  }`}
                >
                  {/* Color Swatch Bars */}
                  <div className="flex h-10 w-full">
                    {theme.colors.map((c, i) => (
                      <div
                        key={i}
                        className="flex-1 h-full"
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>

                  {/* Theme Info Box */}
                  <div
                    className="p-2.5 flex items-center justify-between"
                    style={{ backgroundColor: theme.bgColor }}
                  >
                    <div>
                      <h4 className="text-xs font-bold text-white">
                        {theme.name}
                      </h4>
                      <p className="text-[10px] text-zinc-400">Dark theme</p>
                    </div>

                    {isSelected && (
                      <span className="w-5 h-5 rounded-full bg-[#ab4cff] text-white flex items-center justify-center text-xs font-black">
                        ✓
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section: Light Themes */}
        <div className="mt-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-4 rounded-full bg-purple-500" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-purple-300">
              Light Themes (ธีมสว่าง)
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {lightThemes.map((theme) => {
              const isSelected = activeTheme === theme.key;
              return (
                <div
                  key={theme.key}
                  onClick={() => onSelectTheme(theme.key)}
                  className={`group relative rounded-[16px] border-0 overflow-hidden cursor-pointer transition-all duration-200 ${
                    isSelected
                      ? "ring-2 ring-purple-400"
                      : "hover:scale-[1.02]"
                  }`}
                >
                  <div className="flex h-10 w-full">
                    {theme.colors.map((c, i) => (
                      <div
                        key={i}
                        className="flex-1 h-full"
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>

                  <div
                    className="p-2.5 flex items-center justify-between"
                    style={{ backgroundColor: "#18212c" }}
                  >
                    <div>
                      <h4 className="text-xs font-bold text-white">
                        {theme.name}
                      </h4>
                      <p className="text-[10px] text-zinc-400">Light theme</p>
                    </div>

                    {isSelected && (
                      <span className="w-5 h-5 rounded-full bg-[#ab4cff] text-white flex items-center justify-center text-xs font-black">
                        ✓
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Modal Footer Note */}
        <div className="mt-6 pt-4 border-t border-purple-500/20 text-center">
          <p className="text-xs text-zinc-400 font-medium">
            เลือกธีมที่ต้องการเพื่อทดสอบการเปลี่ยนบรรยากาศภาพและสีของเว็บได้ทันที
          </p>
        </div>
      </div>
    </div>
  );
};
