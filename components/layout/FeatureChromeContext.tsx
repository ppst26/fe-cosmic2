"use client";

import React from "react";

const FeatureChromeContext = React.createContext<false | "page" | "hub" | "dialog">(false);

/** true = อยู่ใน FeatureChromeShell (header / nav / footer / ปุ่มลอย ถูกวาดโดย shell แล้ว) */
export function useInFeatureChrome(): boolean {
  return Boolean(React.useContext(FeatureChromeContext));
}

/** Desktop hub routes already have a dialog around the page slot. */
export function useFeatureChromeMode() {
  return React.useContext(FeatureChromeContext);
}

export const FeatureChromeProvider = FeatureChromeContext.Provider;
