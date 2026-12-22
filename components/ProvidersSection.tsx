"use client";

import React from "react";
import { Network } from "lucide-react";
import { useT } from "@/lib/i18n/I18nProvider";
import { HOME_PROVIDER_LOGO_MARQUEE } from "@/app/data/homeProviderLogosData";
import { ProviderLogoMarquee } from "@/components/ProviderLogoMarquee";

export function ProvidersSection() {
  const t = useT("home");
  const logos = HOME_PROVIDER_LOGO_MARQUEE;

  return (
    <section className="providers-section my-3 w-full min-w-0 max-w-full" aria-label="Providers">
      <div className="mb-3 flex items-center justify-between sm:mb-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5">
            <Network className="h-5 w-5 text-zinc-400" />
          </div>
          <h2 className="text-lg font-bold text-[var(--text-primary)] sm:text-xl">Providers</h2>
        </div>
      </div>

      {logos.length === 0 ? (
        <p className="py-6 text-center text-sm text-zinc-500">{t("providers.empty")}</p>
      ) : (
        <ProviderLogoMarquee items={logos} />
      )}
    </section>
  );
}
