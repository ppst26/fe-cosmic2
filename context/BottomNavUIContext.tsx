"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

interface BottomNavUIContextValue {
  suppressed: boolean;
  setSuppressed: (value: boolean) => void;
}

const BottomNavUIContext = createContext<BottomNavUIContextValue | null>(null);

export function BottomNavUIProvider({ children }: { children: React.ReactNode }) {
  const [suppressed, setSuppressedState] = useState(false);
  const setSuppressed = useCallback((value: boolean) => {
    setSuppressedState(value);
  }, []);

  const value = useMemo(
    () => ({ suppressed, setSuppressed }),
    [suppressed, setSuppressed],
  );

  return (
    <BottomNavUIContext.Provider value={value}>{children}</BottomNavUIContext.Provider>
  );
}

export function useBottomNavUI(): BottomNavUIContextValue {
  const ctx = useContext(BottomNavUIContext);
  if (!ctx) {
    throw new Error("useBottomNavUI ต้องใช้ภายใน BottomNavUIProvider");
  }
  return ctx;
}

/** ซ่อน bottom nav ชั่วคราว (เช่น ขั้นใส่ราคาหวย) — คืนค่าเมื่อ unmount */
export function useBottomNavSuppress(suppress: boolean) {
  const { setSuppressed } = useBottomNavUI();

  useEffect(() => {
    setSuppressed(suppress);
    return () => setSuppressed(false);
  }, [suppress, setSuppressed]);
}
