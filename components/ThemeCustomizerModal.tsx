"use client";

import { usePresence } from "@/lib/usePresence";
import React, { useState } from "react";
import { Crown } from "lucide-react";
import { useTheme } from "@/lib/theme";
import { THEMES, type ThemeOption } from "@/lib/themes";

type ThemeGroup = ThemeOption["group"];
type ThemeStyle = ThemeOption["style"];

/** กลุ่มใหญ่ → กลุ่มย่อยตามลำดับที่แสดง (ตรงกับ group/style ใน scripts/themes/presets.shared.json) */
const GROUPS: { id: ThemeGroup; label: string; styles: { id: ThemeStyle; label: string }[] }[] = [
  {
    id: "solid",
    label: "สีเรียบ (Solid)",
    styles: [
      { id: "tonal", label: "โทนเดียวกัน เข้ม-อ่อน" },
      { id: "complementary", label: "สีตรงข้าม" },
    ],
  },
  {
    id: "gradient",
    label: "ไล่สี (Gradient)",
    styles: [
      { id: "mono", label: "ไล่เฉดสีเดียว" },
      { id: "duo", label: "ไล่สีคู่แมทช์" },
    ],
  },
];

interface ThemeCustomizerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function ThemeGrid({
  title,
  themes,
  activeTheme,
  onSelect,
}: {
  title: string;
  themes: ThemeOption[];
  activeTheme: string;
  onSelect: (key: string) => void;
}) {
  return (
    <div className="mt-5">
      <div className="flex items-center gap-2 mb-3">
        <span className="w-1.5 h-4 rounded-full bg-[var(--accent-primary)]" />
        <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--text-secondary)]">{title}</h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {themes.map((theme) => {
          const isSelected = activeTheme === theme.key;
          return (
            <button
              key={theme.key}
              type="button"
              onClick={() => onSelect(theme.key)}
              aria-pressed={isSelected}
              className={`group relative rounded-[16px] border-0 p-0 overflow-hidden cursor-pointer text-left transition-all duration-200 ${
                isSelected ? "ring-2 ring-[var(--accent-primary)]" : "hover:scale-[1.02]"
              }`}
            >
              <div className="flex h-10 w-full">
                {theme.colors.map((c, i) => (
                  <div key={i} className="flex-1 h-full" style={{ backgroundColor: c }} />
                ))}
              </div>

              <div className="p-2.5 flex items-center justify-between" style={{ backgroundColor: theme.bgColor }}>
                <div>
                  <h4 className="text-xs font-bold" style={{ color: theme.isDark ? "#ffffff" : "#1f2937" }}>
                    {theme.name}
                  </h4>
                  <p className="text-[10px]" style={{ color: theme.isDark ? "#a1a1aa" : "#6b7280" }}>
                    {theme.isDark ? "Dark theme" : "Light theme"}
                  </p>
                </div>

                {isSelected && (
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-black"
                    style={{ backgroundColor: theme.colors[0], color: "#ffffff" }}
                  >
                    ✓
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export const ThemeCustomizerModal: React.FC<ThemeCustomizerModalProps> = ({ isOpen, onClose }) => {
  const presence = usePresence(isOpen);
  const { theme, setTheme } = useTheme();
  const [group, setGroup] = useState<ThemeGroup>(() => THEMES.find((x) => x.key === theme)?.group ?? "gradient");
  const pick = (key: string) => {
    setTheme(key);
    onClose();
  };
  if (!presence.render) return null;

  const current = GROUPS.find((g) => g.id === group) ?? GROUPS[1];

  return (
    <div data-presence={presence.state} className="fixed inset-0 z-[105] flex items-center justify-center p-4 bg-black/80 animate-fade-in">
      <div className="m-dialog-panel relative w-full max-w-2xl border-0 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.8)] p-6 max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Crown className="h-5 w-5 text-zinc-400" aria-hidden="true" />
            <h2 className="text-xl font-extrabold text-white tracking-wide">Cosmic Theme</h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors border-0"
          >
            ✕
          </button>
        </div>

        <div role="tablist" aria-label="Cosmic Theme" className="mt-4 grid grid-cols-2 gap-1 rounded-xl bg-[var(--bg-surface-2)] p-1">
          {GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              role="tab"
              aria-selected={group === g.id}
              onClick={() => setGroup(g.id)}
              className={`h-9 cursor-pointer rounded-lg border-0 text-sm font-semibold transition-colors ${
                group === g.id
                  ? "bg-[var(--t-ps,var(--accent-primary))] text-[var(--t-at,#fff)]"
                  : "bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>

        {current.styles.map((st) => {
          const themes = THEMES.filter((t) => t.isDark && t.group === group && t.style === st.id);
          if (themes.length === 0) return null;
          return <ThemeGrid key={st.id} title={st.label} themes={themes} activeTheme={theme} onSelect={pick} />;
        })}

        <div className="mt-6 pt-4 border-t border-white/10 text-center">
          <p className="text-xs text-zinc-400 font-medium">
            เลือกธีมที่ต้องการเพื่อทดสอบการเปลี่ยนบรรยากาศภาพและสีของเว็บได้ทันที
          </p>
        </div>
      </div>
    </div>
  );
};
