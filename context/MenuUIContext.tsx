"use client";

import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import { ThemeCustomizerModal } from "@/components/ThemeCustomizerModal";

interface MenuUIContextValue {
  openTheme: () => void;
  isMobileMenuOpen: boolean;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  toggleMobileMenu: () => void;
}

const MenuUIContext = createContext<MenuUIContextValue | null>(null);

export function MenuUIProvider({ children }: { children: React.ReactNode }) {
  const [themeOpen, setThemeOpen] = useState(false);
  const openTheme = useCallback(() => setThemeOpen(true), []);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const openMobileMenu = useCallback(() => setIsMobileMenuOpen(true), []);
  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);
  const toggleMobileMenu = useCallback(() => setIsMobileMenuOpen((v) => !v), []);

  const value = useMemo(
    () => ({
      openTheme,
      isMobileMenuOpen,
      openMobileMenu,
      closeMobileMenu,
      toggleMobileMenu,
    }),
    [openTheme, isMobileMenuOpen, openMobileMenu, closeMobileMenu, toggleMobileMenu],
  );

  return (
    <MenuUIContext.Provider value={value}>
      {children}
      <ThemeCustomizerModal isOpen={themeOpen} onClose={() => setThemeOpen(false)} />
    </MenuUIContext.Provider>
  );
}

export function useMenuUI(): MenuUIContextValue {
  const ctx = useContext(MenuUIContext);
  if (!ctx) {
    throw new Error("useMenuUI ต้องใช้ภายใน MenuUIProvider");
  }
  return ctx;
}

export function useMenuUIOptional(): MenuUIContextValue | null {
  return useContext(MenuUIContext);
}
