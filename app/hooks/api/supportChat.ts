"use client";

import useSWR from "swr";
import { useAuth } from "@/app/components/auth/AuthProvider";
import { getThread, sendMessage } from "@/lib/api/supportChat";

export function useSupportChat() {
  const { user } = useAuth();
  const owner = user?.id ?? "guest";
  const thread = useSWR(["support", owner], async () => {
    const result = await getThread(owner);
    if (!result.ok) throw new Error();
    return result.data;
  });
  return {
    ...thread,
    send: (text: string, file?: File) => thread.mutate(sendMessage(owner, text, file), { revalidate: false }),
  };
}
