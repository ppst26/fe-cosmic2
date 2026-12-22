"use client";

import type { ReactNode } from "react";
import { OverlayPanel } from "@/app/components/hub/OverlayPanel";
import { usePathname, useRouter } from "@/lib/i18n/navigation";

/** Search, promotion details and reward subpages supply their own localized title. */
export function FeatureRouteDialog({ title, children }: { title: string; children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  return (
    <OverlayPanel
      open
      title={title}
      onClose={() => router.replace("/")}
      panelClassName={pathname === "/search" ? "md:max-w-[1040px] md:h-[min(88dvh,720px)]" : "md:max-w-[720px]"}
      zClassName="z-[85]"
    >
      {children}
    </OverlayPanel>
  );
}
