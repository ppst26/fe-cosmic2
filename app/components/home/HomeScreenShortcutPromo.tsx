"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

import { usePwaInstall } from "@/app/components/pwa/PwaInstallProvider";
import { useToast } from "@/context/ToastContext";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n/I18nProvider";
import type { MessageKey } from "@/lib/i18n/messages";

/** โลโก้กลมในวง glow — public/cmb-rounded.avif */
const HOME_A2HS_ROUND_LOGO_SRC = "/cmb-rounded.avif";

type InstallPlatform = "android" | "ios";

const INSTALL_STEP_LAUNCH: MessageKey<"home"> = "a2hs.steps.launch";

const INSTALL_STEPS: Record<InstallPlatform, MessageKey<"home">[]> = {
  android: ["a2hs.steps.android1", "a2hs.steps.android2", "a2hs.steps.android3", INSTALL_STEP_LAUNCH],
  ios: ["a2hs.steps.ios1", "a2hs.steps.ios2", "a2hs.steps.ios3", INSTALL_STEP_LAUNCH],
};

/** ไอคอน Android สำหรับปุ่มเลือกแพลตฟอร์ม */
function AndroidGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.6 11.5c0-.9-.1-1.7-.4-2.5l1.4-1.1a.35.35 0 0 0-.1-.55l-1.3-2.3a.35.35 0 0 0-.5-.1l-1.6 1.2a7.2 7.2 0 0 0-4.2-1.2 7.2 7.2 0 0 0-4.2 1.2L5.6 4.9a.35.35 0 0 0-.5.1L3.8 7.3a.35.35 0 0 0-.1.55l1.4 1.1c-.3.8-.4 1.6-.4 2.5v1h12.9v-1Zm-8.1 0a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Zm6.5 0a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM6.2 13.5v5.1c0 .6.5 1.1 1.1 1.1h.9v2.1c0 .8.6 1.4 1.4 1.4s1.4-.6 1.4-1.4v-2.1h2.6v2.1c0 .8.6 1.4 1.4 1.4s1.4-.6 1.4-1.4v-2.1h.9c.6 0 1.1-.5 1.1-1.1v-5.1H6.2Z" />
    </svg>
  );
}

/** ไอคอน Apple สำหรับปุ่มเลือกแพลตฟอร์ม */
function AppleGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.7 12.6c.02 2.2 1.93 2.94 1.95 2.95-.02.06-.31 1.05-1.02 2.08-.62.9-1.26 1.8-2.27 1.82-.99.02-1.31-.58-2.45-.58-1.14 0-1.5.56-2.44.6-1 .04-1.76-.92-2.39-1.82-1.3-1.88-2.3-5.3-.96-7.6.67-1.16 1.86-1.9 3.16-1.92 1-.02 1.94.67 2.45.67.5 0 1.62-.83 2.73-.71.46.02 1.76.19 2.59 1.43-.07.04-1.55.9-1.53 2.68ZM14.2 4.2c.55-.66.92-1.58.82-2.5-.79.03-1.74.53-2.31 1.18-.51.59-.96 1.54-.84 2.45.89.07 1.8-.45 2.33-1.13Z" />
    </svg>
  );
}

/** ตรวจว่าเปิดจาก PWA / หน้าโฮมแล้วหรือยัง */
function useIsInstalledPwa() {
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const standaloneMedia = window.matchMedia("(display-mode: standalone)");
    const iosStandalone =
      "standalone" in window.navigator &&
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;

    const sync = () => {
      setInstalled(standaloneMedia.matches || iosStandalone);
    };

    sync();
    standaloneMedia.addEventListener("change", sync);
    return () => standaloneMedia.removeEventListener("change", sync);
  }, []);

  return installed;
}

/**
 * การ์ดชวนเพิ่มปุ่มลัดหน้าโฮม — มือถือเท่านั้น (lg:hidden)
 * วางใน app/[lang]/(lobby)/page.tsx (ตรรกะเดียวกับ HomeLobbyPage ของ glass)
 */
export function HomeScreenShortcutPromo({ className }: { className?: string }) {
  const t = useT("home");
  const isInstalled = useIsInstalledPwa();
  const { canPrompt, promptInstall } = usePwaInstall();
  const { showToast } = useToast();
  const [platform, setPlatform] = useState<InstallPlatform>("ios");
  const [stepsOpen, setStepsOpen] = useState(false);
  const [installing, setInstalling] = useState(false);

  useEffect(() => {
    const android = /android/i.test(window.navigator.userAgent);
    setPlatform(android ? "android" : "ios");
  }, []);

  if (isInstalled) return null;

  const openManualSteps = (next: InstallPlatform) => {
    setPlatform(next);
    setStepsOpen(true);
  };

  const handleAndroidClick = async () => {
    setPlatform("android");
    if (!canPrompt) {
      openManualSteps("android");
      return;
    }
    setInstalling(true);
    const outcome = await promptInstall();
    setInstalling(false);
    if (outcome === "accepted") {
      showToast(t("a2hs.installed"), "success");
      return;
    }
    if (outcome === "unavailable") openManualSteps("android");
  };

  const handleIosClick = () => {
    openManualSteps("ios");
  };

  const steps = INSTALL_STEPS[platform];
  const stepsPanelId = "home-a2hs-steps-panel";
  const platformBtn = (active: boolean) =>
    cn(
      "inline-flex h-10 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border-0 text-sm font-semibold transition-colors disabled:opacity-60",
      active
        ? "bg-[#ffffff] text-[#1b2230]"
        : "bg-[#ffffff]/20 text-[#ffffff] hover:bg-[#ffffff]/30",
    );

  return (
    <section
      className={cn("w-full min-w-0 lg:hidden", className)}
      aria-labelledby="home-a2hs-section-title"
    >
      <h2 id="home-a2hs-section-title" className="mb-2 text-base font-black text-white">
        {t("a2hs.title")}
      </h2>

      <div className="flex items-center gap-3 overflow-hidden rounded-2xl p-4 text-[#ffffff]" style={{ background: "var(--chrome-bg, var(--primary-gradient))" }}>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-[#ffffff]">{t("a2hs.cardTitle")}</p>
          <p className="mt-0.5 text-xs text-[#ffffff]/80">{t("a2hs.cardSubtitle")}</p>

          <div className="mt-3 flex gap-2" role="group" aria-label={t("a2hs.platformsAriaLabel")}>
            <button
              type="button"
              className={platformBtn(platform === "android")}
              aria-pressed={platform === "android"}
              disabled={installing}
              onClick={() => void handleAndroidClick()}
            >
              <AndroidGlyph className="size-4" />
              Android
            </button>
            <button
              type="button"
              className={platformBtn(platform === "ios")}
              aria-pressed={platform === "ios"}
              onClick={handleIosClick}
            >
              <AppleGlyph className="size-4" />
              iOS
            </button>
          </div>
        </div>

        <div className="relative size-24 shrink-0" aria-hidden="true">
          <div className="absolute inset-0 rounded-full bg-[var(--brand-violet-500)]/25 blur-xl" />
          <Image
            src={HOME_A2HS_ROUND_LOGO_SRC}
            alt=""
            width={136}
            height={136}
            className="relative size-full object-contain"
          />
        </div>
      </div>

      <div className="mt-2 overflow-hidden rounded-2xl bg-[var(--surface-2)]">
        <button
          type="button"
          className="flex w-full cursor-pointer items-center justify-between gap-2 border-0 bg-transparent px-4 py-3 text-left text-sm font-bold text-white"
          aria-expanded={stepsOpen}
          aria-controls={stepsPanelId}
          onClick={() => setStepsOpen((open) => !open)}
        >
          <span>{t("a2hs.stepsTitle", { platform: platform === "ios" ? "iOS" : "Android" })}</span>
          <ChevronDown
            className={cn("size-4 shrink-0 transition-transform duration-200", stepsOpen && "rotate-180")}
            aria-hidden
          />
        </button>
        <div id={stepsPanelId} hidden={!stepsOpen} className="px-4 pb-4">
          <ol className="m-0 flex list-none flex-col gap-2.5 p-0" aria-live="polite">
            {steps.map((step, index) => (
              <li key={`${platform}-${index}`} className="flex items-start gap-2.5 text-xs text-zinc-300">
                <span
                  className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--brand-violet-600)] text-[11px] font-black text-white"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <span className="pt-0.5">{t(step)}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
