"use client";

import React from "react";
import Image from "next/image";
import { ShieldCheck, Sparkles } from "lucide-react";
import type { PromotionDetailContent, PromotionDetailId } from "@/app/types/promotions";
import { usePromotionDetail } from "@/app/hooks/api/promotions";
import { EmptyState } from "@/app/components/ui/StatusState";
import { ResourceGate } from "@/app/components/ui/ResourceGate";
import { useT } from "@/lib/i18n/I18nProvider";

/** ตัด emoji ออกจากข้อความรายละเอียดโปร */
function withoutEmoji(text: string): string {
  return text.replace(/\p{Extended_Pictographic}/gu, "").replace(/\s{2,}/g, " ").trim();
}

/** เนื้อหาหน้า /promotions/[id] — โหลดผ่าน usePromotionDetail (GET /api/promotions/[id]) */
export function PromotionDetailPageContent({ id }: { id: string }) {
  const t = useT("promotions");
  const detail = usePromotionDetail(id as PromotionDetailId);

  if (detail.data === null && detail.error?.status === 404) {
    return <EmptyState title={t("detail.notFound")} description={t("detail.notFoundDesc")} />;
  }

  return (
    <ResourceGate resource={detail} loadingLabel={t("detail.loading")} errorTitle={t("detail.notFound")}>
      {(content) => <PromotionDetailBody content={content} />}
    </ResourceGate>
  );
}

function PromotionDetailBody({ content }: { content: PromotionDetailContent }) {
  const t = useT("promotions");
  return (
    <article className="m-dialog-panel mx-auto w-full max-w-[560px] overflow-hidden rounded-[26px] border-0 lg:grid lg:max-w-none lg:grid-cols-2 lg:items-start lg:rounded-md">
      {content.bannerSrc ? (
        <Image
          src={content.bannerSrc}
          alt=""
          width={1600}
          height={900}
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority
          className="block h-auto w-full lg:h-full lg:object-cover"
        />
      ) : null}

      <div className="space-y-4 p-5 lg:p-8">
        <div className="space-y-1.5">
          <span className="badge-pill-accent inline-flex items-center gap-1.5 px-3 py-1 text-xs font-black">
            <Sparkles className="w-3.5 h-3.5" />
            {t("detail.heading")}
          </span>
          <h2 className="text-lg sm:text-xl font-black text-white">{withoutEmoji(content.bannerTitle)}</h2>
          {content.bannerSubtitle ? (
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{withoutEmoji(content.bannerSubtitle)}</p>
          ) : null}
        </div>

        {content.blocks.map((block, index) => {
          const bullets = block.bullets?.map(withoutEmoji).filter(Boolean);
          return (
            <div
              key={`${block.title}-${index}`}
              className="rounded-2xl surface p-3.5 space-y-2 border border-white/[0.04]"
            >
              <span className="text-xs font-extrabold text-white flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-zinc-400 shrink-0" />
                {withoutEmoji(block.title)}
              </span>
              {block.description ? (
                <p className="text-xs text-zinc-400 leading-relaxed">{withoutEmoji(block.description)}</p>
              ) : null}
              {bullets && bullets.length > 0 ? (
                <ul className="space-y-1.5 text-xs text-zinc-400 list-disc list-inside">
                  {bullets.map((line) => (
                    <li key={line} className="leading-relaxed">
                      {line}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          );
        })}

        <p className="text-[11px] text-zinc-500 leading-relaxed">{withoutEmoji(content.footerNote)}</p>
      </div>
    </article>
  );
}
