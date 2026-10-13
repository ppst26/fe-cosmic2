"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";
import { AVATAR_PRESETS, avatarPresetImageUrl } from "@/app/data/avatarPresets";
import { Presence } from "@/components/Presence";

interface ProfileAvatarPickerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentPresetId: string;
  onSelect: (presetId: string) => void | Promise<void>;
}

/**
 * เลือก avatar preset — บันทึกทันทีเมื่อแตะ (onSelect เรียก PATCH /api/auth/profile ที่หน้า account)
 * เปิดจากหน้าโปรไฟล์ · bottom sheet บนมือถือ / กล่องกลางจอบน desktop
 */
export function ProfileAvatarPicker({
  open,
  onOpenChange,
  currentPresetId,
  onSelect,
}: ProfileAvatarPickerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  return (
    <Presence show={open}>
      <div className="fixed inset-0 z-[120] flex items-end justify-center lg:items-center">
        <button
          type="button"
          aria-label="ปิด"
          onClick={() => onOpenChange(false)}
          className="cosmic-dialog-overlay m-fade absolute inset-0 border-0 cursor-pointer"
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="เลือกรูปโปรไฟล์"
          className="cosmic-mobile-sheet cosmic-modal-shell animate-slide-up relative z-10 flex max-h-[min(88dvh,640px)] w-full max-w-[460px] min-h-0 flex-col gap-3 rounded-b-none px-4 pb-5 pt-4 lg:rounded-b-[var(--radius-panel)]"
        >
          <div className="flex items-start justify-between gap-2">
            <h2 className="text-lg font-medium text-white">เลือกรูปโปรไฟล์</h2>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              aria-label="ปิด"
              className="flex h-8 w-8 items-center justify-center rounded-full border-0 bg-white/[0.06] text-zinc-300 cursor-pointer hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="text-xs text-zinc-400">
            เลือกรูปจากชุดตัวละคร — บันทึกทันทีเมื่อแตะ
          </p>

          <ul
            className="grid min-h-0 flex-1 grid-cols-4 content-start gap-2.5 overflow-y-auto py-1"
            role="list"
          >
            {AVATAR_PRESETS.map((preset) => {
              const selected = preset.id === currentPresetId;
              return (
                <li key={preset.id}>
                  <button
                    type="button"
                    onClick={() => {
                      if (!selected) onSelect(preset.id);
                      onOpenChange(false);
                    }}
                    aria-pressed={selected}
                    className={
                      "flex w-full flex-col items-center gap-1 rounded-2xl border-0 bg-[var(--bg-nav)] p-1.5 cursor-pointer transition-colors hover:bg-[var(--bg-surface)] " +
                      (selected ? "ring-2 ring-purple-400" : "ring-1 ring-white/[0.05]")
                    }
                  >
                    <img
                      src={avatarPresetImageUrl(preset.id, 128)}
                      alt=""
                      width={56}
                      height={56}
                      className="aspect-square w-full max-w-[56px] rounded-full object-cover"
                      loading="lazy"
                    />
                    <span className="text-[10px] font-medium text-zinc-400">
                      ตัวละคร {preset.number}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Presence>
  );
}
