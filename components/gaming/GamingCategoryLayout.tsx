"use client";

import React from "react";
import { usePathname } from "@/lib/i18n/navigation";
import { HeaderBar, Footer, CategoryNav, JackpotSidebar } from "@/components/layout";
import { GameSearchBar } from "@/components/GameSearchBar";
import { useAuthUI } from "@/context/AuthUIContext";
import { useDeposit } from "@/context/DepositContext";
import { useT } from "@/lib/i18n/I18nProvider";
import type { LobbyContent } from "@/lib/api/lobby";
import { getGamingCategory, type GamingCategoryId } from "@/lib/gamingCategories";
import { isGamingProviderDetailPath } from "@/lib/gamingLayout";
import "@/app/styles/gaming-lobby.css";

function navCatFromCategory(categoryId: GamingCategoryId): string {
  switch (categoryId) {
    case "slot":
      return "slot";
    case "casino":
      return "casino";
    case "sport":
      return "sport";
    case "fish":
      return "fish";
    case "card":
      return "table";
    default:
      return "home";
  }
}

export function GamingCategoryLayout({
  categoryId,
  content,
  children,
}: {
  categoryId: GamingCategoryId;
  /** เนื้อหา lobby ที่ layout (server) โหลดผ่าน loadLobbyContent() */
  content: LobbyContent;
  children: React.ReactNode;
}) {
  const t = useT("home");
  const meta = getGamingCategory(categoryId);
  const pathname = usePathname();
  const { openLogin, openRegister } = useAuthUI();
  const { openDeposit, openWithdraw } = useDeposit();
  const activeCat = navCatFromCategory(categoryId);

  if (!meta) return null;

  const isProviderGamesPage = isGamingProviderDetailPath(pathname, meta.basePath);

  return (
    <div className="flex min-h-screen flex-col bg-[#0b0b0b] text-white selection:bg-purple-600 selection:text-[#26262a]">
      <HeaderBar
        activeCat={activeCat}
        onSelectCat={() => {}}
        onOpenLogin={openLogin}
        onOpenRegister={openRegister}
        onOpenDeposit={openDeposit}
        onOpenWithdraw={openWithdraw}
      />

      <CategoryNav />

      <div className="w-full max-w-[1440px] mx-auto flex-1 px-2 sm:px-4 lg:px-6 py-3 sm:py-4">
        <GameSearchBar className="my-2 sm:my-2.5" placeholder={t("categoryProviders.searchPlaceholder.default")} />

        <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          <div
            className={
              isProviderGamesPage ? "min-w-0 lg:col-span-12" : "min-w-0 lg:col-span-8 xl:col-span-9"
            }
          >
            {children}
          </div>
          {!isProviderGamesPage ? (
            <div className="hidden lg:block lg:col-span-4 xl:col-span-3">
              <div className="sticky top-24">
                <JackpotSidebar tournaments={content.tournaments} promotions={content.banners.promoCarousel} />
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <Footer />
    </div>
  );
}
