"use client";

import { useEffect } from "react";
import { useAuth } from "@/app/components/auth/AuthProvider";
import { useMemberSession } from "./memberSession";

export function useRecentGames() {
  const { user } = useAuth();
  return useMemberSession<string[]>(user ? "recent-games:" + user.id : null, [],
    rows => Array.isArray(rows) && rows.every(row => typeof row === "string"));
}

export function useRecordGame(provider: string, code: string | null, launched: boolean) {
  const { data, update } = useRecentGames();
  useEffect(() => {
    if (!launched || !code || code.toLowerCase() === "lobby") return;
    const key = JSON.stringify([provider, code]);
    if (data[0] === key) return;
    void update(rows => [key, ...rows.filter(row => row !== key)].slice(0,100));
  }, [provider, code, launched, data, update]);
}
