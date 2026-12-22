"use client";

import { useMyPromotions } from "./promotions";
import { usePathname } from "@/lib/i18n/navigation";
import { isMockMode } from "@/lib/api/mock";

export function useMemberPromotions() {
  const result = useMyPromotions();
  const mockMember = usePathname() !== "/" && isMockMode();
  if (!mockMember || !result.data) return result;
  // The bundled mock automatically seeds a welcome offer on the first read.
  const items = result.data.items.filter(item => item.promotionId !== "welcome");
  return { ...result, data: { ...result.data, items } };
}
