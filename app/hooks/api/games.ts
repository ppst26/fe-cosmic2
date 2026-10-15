"use client";

import { fetchGamingProviders } from "@/lib/api/gamingProviders";
import type { GamingCategoryId } from "@/lib/gamingCategories";
import { useApi } from "@/app/hooks/useApi";

/** ค่ายเกมของหมวด (โลโก้มาจาก API — ดู lib/api/gamingProviders.ts) */
export const useGamingProviders = (categoryId: GamingCategoryId) =>
  useApi(["gaming-providers", categoryId], () => fetchGamingProviders(categoryId));
