"use client";

import React, { useState } from "react";
import Link from "@/lib/i18n/navigation";
import { ArrowLeft } from "lucide-react";
import { HeaderBar, FloatingControls, FeaturePageTitle } from "@/components/layout";
import { LoginModal } from "@/components/LoginModal";
import { WalletModal } from "@/components/WalletModal";
import { ThemeCustomizerModal } from "@/components/ThemeCustomizerModal";
import { cn } from "@/lib/utils";

export interface LotteryRouteShellProps {
  children: React.ReactNode;
  activeCategoryId?: string;
  subHeader?: { title: string; backHref?: string };
  mainClassName?: string;
  hideBottomNav?: boolean;
}

export function LotteryRouteShell({
  children,
  activeCategoryId = "lotto",
  subHeader,
  mainClassName,
  hideBottomNav = false,
}: LotteryRouteShellProps) {
  const [activeCat, setActiveCat] = useState(activeCategoryId);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);
  const [walletModal, setWalletModal] = useState<{
    isOpen: boolean;
    tab?: "deposit-withdraw" | "promo" | "history";
    subTab?: "deposit" | "withdraw";
  }>({ isOpen: false, tab: "deposit-withdraw", subTab: "deposit" });

  const isLotteryShell = activeCategoryId === "lottery" || activeCategoryId === "lotto";
  /** หน้าหมวดหวย (/lottery) — ใส่ bg รูปหมวดแบบเดียวกับหมวดเกม */
  const isLotteryHub = Boolean(mainClassName?.includes("lottery-hub-page"));
  const isSlipsPage = mainClassName?.includes("lottery-slips-page");
  const isScrollableLotteryPage =
    mainClassName?.includes("lottery-scroll-page") ||
    mainClassName?.includes("lottery-hub-page") ||
    isSlipsPage;

  return (
    <div className="lobby-desktop-shell lobby-desktop-shell--lottery min-h-screen flex flex-col page text-white selection:bg-purple-600 selection:text-[#0d141d]">
      <div className="lobby-desktop-shell__header-band shrink-0">
      {/* 1. Global Header Bar */}
      <HeaderBar
        activeCat={activeCat}
        onSelectCat={setActiveCat}
        onOpenLogin={() => setIsLoginOpen(true)}
        onOpenRegister={() => setIsRegisterOpen(true)}
        onOpenTheme={() => setIsThemeModalOpen(true)}
        onOpenDeposit={() =>
          setWalletModal({
            isOpen: true,
            tab: "deposit-withdraw",
            subTab: "deposit",
          })
        }
        onOpenWithdraw={() =>
          setWalletModal({
            isOpen: true,
            tab: "deposit-withdraw",
            subTab: "withdraw",
          })
        }
      />

      {/* 2. Breadcrumb & SubHeader Bar */}
      <div className="md:hidden w-full border-b border-white/[0.06] bg-[var(--bg-nav)] sticky top-[var(--mobile-chrome-height,56px)] md:top-[64px] z-30">
        <div className="max-w-[var(--lobby-content-max)] mx-auto flex items-center gap-2 px-3 py-2 sm:gap-3 sm:px-4 lg:px-6">
          <div className="flex min-w-0 flex-1 items-center gap-2">
            {subHeader?.backHref ? (
              <Link
                href={subHeader.backHref}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/14 bg-[var(--bg-surface-2)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-all hover:border-white/22 hover:bg-[var(--surface-4)]"
                aria-label="กลับ"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">ย้อนกลับ</span>
              </Link>
            ) : null}
            {subHeader?.title ? (
              <h1 className="m-0 min-w-0 truncate text-sm font-semibold leading-snug text-[var(--text-primary)] sm:text-base">
                {subHeader.title}
              </h1>
            ) : null}
          </div>
        </div>
      </div>
      </div>

      <div
        className={cn("lobby-desktop-shell__desk-body flex min-h-0 flex-1 flex-col", isLotteryHub && "category-bg-page")}
        data-category={isLotteryHub ? "lottery" : undefined}
      >
        <div className="lobby-desktop-shell__center-container flex min-h-0 flex-1 flex-col">
          <div className="lobby-desktop-shell__frame lobby-desktop-shell__frame--dex flex min-h-0 flex-1 flex-col">
            <div className="lobby-desktop-main flex min-h-0 flex-1 flex-col">
              <div className="lobby-desktop-workspace flex min-h-0 flex-1 flex-col">
                <div className="lobby-desktop-center flex min-h-0 flex-1 flex-col">
                  <main
                    className={cn(
                      "page-shell page-shell--feature mx-auto flex w-full min-h-0 min-w-0 max-w-[var(--lobby-content-max)] flex-col overflow-x-clip px-2 sm:px-4 lg:px-6",
                      isLotteryShell ? "lottery-page-main flex min-h-0 flex-1 flex-col pt-0" : "pt-4 py-4 sm:py-6",
                      isLotteryShell && subHeader?.title && "lottery-page-main--with-route-title",
                      isLotteryShell
                        ? hideBottomNav
                          ? "pb-4"
                          : isScrollableLotteryPage
                            ? "pb-4 sm:pb-6"
                            : "pb-4"
                        : hideBottomNav
                          ? "pb-6"
                          : "pb-16 sm:pb-8",
                      mainClassName,
                    )}
                  >
                    {subHeader?.title ? (
                      <header className="lottery-route-page-head relative mb-3 hidden shrink-0 md:mb-4 md:block">
                        {subHeader.backHref ? (
                          <Link
                            href={subHeader.backHref}
                            className="lottery-route-page-head__back absolute left-0 top-1/2 inline-flex -translate-y-1/2 items-center gap-1.5 rounded-lg border border-white/14 bg-[var(--bg-surface-2)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] no-underline transition-colors hover:border-white/22 hover:bg-[var(--surface-4)]"
                            aria-label="กลับ"
                          >
                            <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
                            <span>ย้อนกลับ</span>
                          </Link>
                        ) : null}
                        <FeaturePageTitle
                          className={cn(
                            "lobby-hero-title px-12 sm:px-16",
                            isSlipsPage && "lobby-hero-title--half",
                          )}
                        >
                          {subHeader.title}
                        </FeaturePageTitle>
                      </header>
                    ) : null}
                    {children}
                  </main>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. Floating Controls */}
      <FloatingControls
        onOpenTheme={() => setIsThemeModalOpen(true)}
        onOpenChat={() => alert("เชื่อมต่อฝ่ายบริการลูกค้า 24 ชั่วโมง")}
      />

      {/* 6. Modals */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onSwitchToRegister={() => {
          setIsLoginOpen(false);
          setIsRegisterOpen(true);
        }}
      />

      <ThemeCustomizerModal
        isOpen={isThemeModalOpen}
        onClose={() => setIsThemeModalOpen(false)}
      />

      <WalletModal
        isOpen={walletModal.isOpen}
        onClose={() => setWalletModal((prev) => ({ ...prev, isOpen: false }))}
        initialTab={walletModal.tab}
        initialSubTab={walletModal.subTab}
      />
    </div>
  );
}
