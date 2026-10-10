"use client";

import React from "react";
import Link from "@/lib/i18n/navigation";
import { Network } from "lucide-react";
import { useT } from "@/lib/i18n/I18nProvider";
import { HOME_PROVIDER_LOGO_MARQUEE } from "@/app/data/homeProviderLogosData";
import { ProviderLogoMarquee } from "@/components/ProviderLogoMarquee";

export function ProvidersSection() {
  const t = useT("home");
  const logos = HOME_PROVIDER_LOGO_MARQUEE;

  return (
    <section className="providers-section mt-12 w-full min-w-0 max-w-full sm:mt-14" aria-label="Providers">
      <div className="mb-3 flex items-center justify-between sm:mb-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5">
            <Network className="h-5 w-5 text-purple-300" />
          </div>
          <h2 className="text-lg font-bold text-white sm:text-xl">Providers</h2>
        </div>
        <Link
          href="/slots"
          className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-zinc-300 transition-colors hover:bg-white/10 hover:text-white sm:text-sm"
        >
          View All
        </Link>
      </div>

      {logos.length === 0 ? (
        <p className="py-6 text-center text-sm text-zinc-500">{t("providers.empty")}</p>
      ) : (
        <ProviderLogoMarquee items={logos} />
      )}
    </section>
  );
}
