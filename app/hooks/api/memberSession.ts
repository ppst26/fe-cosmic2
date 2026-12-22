"use client";

import useSWR from "swr";

// Only mock records live here. Never persist files, credentials or server responses.
export function useMemberSession<T>(key: string | null, initial: T, valid: (value: unknown) => boolean) {
  function load(): T {
    if (!key || typeof window === "undefined") return initial;
    try {
      const saved = JSON.parse(sessionStorage.getItem(key) ?? "null");
      if (valid(saved)) return saved;
    } catch { /* Private browsing can disable storage. */ }
    return initial;
  }
  const { data, mutate } = useSWR<T>(key, load, {
    revalidateOnFocus: false, revalidateOnReconnect: false, revalidateIfStale: false,
  });
  function update(change: (state: T) => T) {
    if (!key) return;
    return mutate(current => {
      const next = change(current ?? load());
      try { sessionStorage.setItem(key, JSON.stringify(next)); }
      catch { /* SWR still holds the current session. */ }
      return next;
    }, { revalidate: false });
  }
  return { data: data ?? initial, update };
}
