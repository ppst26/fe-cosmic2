"use client";

import React from "react";

const FeatureChromeContext = React.createContext(false);

/** true = อยู่ใน FeatureChromeShell (header / nav / footer / ปุ่มลอย ถูกวาดโดย shell แล้ว) */
export function useInFeatureChrome(): boolean {
  return React.useContext(FeatureChromeContext);
}

export const FeatureChromeProvider = FeatureChromeContext.Provider;
