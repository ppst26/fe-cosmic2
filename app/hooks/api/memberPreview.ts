"use client";

import { isMockMode } from "@/lib/api/mock";
import { useMemberSession } from "./memberSession";
import { useEffect, useState } from "react";
import { useAuth } from "@/app/components/auth/AuthProvider";
import { useLocale } from "@/lib/i18n/navigation";
import { initialRewards, postReward, type Rewards, bangkokDay, rewardsAt, validRewards } from "@/lib/api/memberPreview";

export function useMemberPreview() {
  const { user } = useAuth();
  const feature = isMockMode();
  const en = useLocale() === "en";
  const [day, setDay] = useState(() => bangkokDay(Date.now()));
  useEffect(() => {
    if (!feature || !user) return;
    const timer = window.setInterval(() => setDay(bangkokDay(Date.now())), 30000);
    return () => window.clearInterval(timer);
  }, [feature, user]);
  const session = useMemberSession(feature && user ? "member-rewards-v2:" + user.id : null, initialRewards, validRewards);
  return {
    feature, en, data: rewardsAt(session.data, day),
    update: (change: (state: Rewards) => Rewards, source = "checkin", id: string = crypto.randomUUID()) =>
      session.update(state => {
        const now = new Date();
        return postReward(rewardsAt(state, bangkokDay(now.getTime())), change, source, id, now.toISOString());
      }),
  };
}
