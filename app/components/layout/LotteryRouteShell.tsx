"use client";

import React, { useState } from "react";
import Link from "@/lib/i18n/navigation";
import { ArrowLeft, ClipboardList } from "lucide-react";
import { HeaderBar, Footer, FloatingControls } from "@/components/layout";
import { Breadcrumb } from "@/components/Breadcrumb";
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
  const [activeTheme, setActiveTheme] = useState("black-purple");
  const [walletModal, setWalletModal] = useState<{
    isOpen: boolean;
    tab?: "deposit-withdraw" | "promo" | "history";
    subTab?: "deposit" | "withdraw";
  }>({ isOpen: false, tab: "deposit-withdraw", subTab: "deposit" });

  const breadcrumbItems: { label: string; href?: string }[] = [
    { label: "หน้าหลัก", href: "/" },
    { label: "แทงหวย", href: "/lottery" },
  ];

  if (subHeader && subHeader.title !== "หวย" && subHeader.title !== "แทงหวย") {
    breadcrumbItems.push({ label: subHeader.title });
  }

  const isLotteryShell = activeCategoryId === "lottery" || activeCategoryId === "lotto";
  const isScrollableLotteryPage =
    mainClassName?.includes("lottery-scroll-page") ||
    mainClassName?.includes("lottery-hub-page") ||
    mainClassName?.includes("lottery-slips-page");

  return (
    <div className="lobby-desktop-shell min-h-screen flex flex-col page text-white selection:bg-purple-600 selection:text-[#0d141d]">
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
      <div className="w-full border-b border-white/[0.06] bg-[#0b121b]/70 backdrop-blur-md sticky top-[56px] sm:top-[64px] z-30">
        <div className="max-w-[1240px] mx-auto px-3 sm:px-4 lg:px-6 py-2 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {subHeader?.backHref && (
              <Link
                href={subHeader.backHref}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold text-zinc-300 hover:text-white bg-[#18212c] hover:bg-[#1d2733] transition-all border border-white/10 shrink-0"
                aria-label="กลับ"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">ย้อนกลับ</span>
              </Link>
            )}

            <Breadcrumb items={breadcrumbItems} showShare={true} className="py-0" />
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/lottery/slips"
              className="px-3 py-1 rounded-full text-xs font-bold text-[#0d141d] hover:text-white bg-purple-500/10 hover:bg-purple-400 border border-purple-500/30 transition-all shrink-0"
            >
              <ClipboardList className="mr-1 inline-block h-3.5 w-3.5 align-[-2px]" aria-hidden="true" />
              โพยของฉัน
            </Link>
          </div>
        </div>
      </div>
      </div>

      <div className="lobby-desktop-shell__desk-body flex min-h-0 flex-1 flex-col">
        <div className="lobby-desktop-shell__center-container flex min-h-0 flex-1 flex-col">
          <div className="lobby-desktop-shell__frame lobby-desktop-shell__frame--dex flex min-h-0 flex-1 flex-col">
            <div className="lobby-desktop-main flex min-h-0 flex-1 flex-col">
              <div className="lobby-desktop-workspace flex min-h-0 flex-1 flex-col">
                <div className="lobby-desktop-center flex min-h-0 flex-1 flex-col">
                  <main
                    className={cn(
                      "page-shell page-shell--feature mx-auto flex w-full min-h-0 min-w-0 max-w-[1240px] flex-col overflow-x-clip px-2 sm:px-4 lg:mx-0 lg:max-w-none lg:px-6",
                      isLotteryShell ? "lottery-page-main pt-0" : "pt-4 py-4 sm:py-6",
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
                    {children}
                  </main>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-[1] shrink-0">
        <Footer />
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
        activeTheme={activeTheme}
        onSelectTheme={(themeKey) => {
          setActiveTheme(themeKey);
          setIsThemeModalOpen(false);
        }}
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
