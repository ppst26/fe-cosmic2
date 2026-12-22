"use client";

import useSWR from "swr";
import { useAuth } from "@/app/components/auth/AuthProvider";
import { useRequireAuthAction } from "@/app/hooks/useRequireAuthAction";
import { readFavorites, saveFavorites } from "@/lib/api/favorites";
import { useToast } from "@/context/ToastContext";
import { useLocale } from "@/lib/i18n/navigation";

export function useFavorites(scope: string) {
  const { user } = useAuth();
  const { requireAuth } = useRequireAuthAction();
  const { showToast } = useToast();
  const en = useLocale() === "en";
  const key = user ? "favorites:" + user.id + ":" + scope : null;
  const { data, mutate } = useSWR(key, readFavorites);
  function selected(id: string, initial = false) {
    return data?.[id] ?? initial;
  }
  function toggle(id: string, initial = false) {
    if (!requireAuth() || !key) return;
    try {
      const values = readFavorites(key);
      values[id] = !(values[id] ?? initial);
      saveFavorites(key, values);
      void mutate(values, { revalidate: false });
    } catch {
      showToast(en ? "Unable to save favorites" : "บันทึกรายการโปรดไม่สำเร็จ", "error");
    }
  }
  return { selected, toggle };
}
