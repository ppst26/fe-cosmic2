"use client";

import React, { useCallback, useState } from "react";
import { useSWRConfig } from "swr";
import Image from "next/image";
import { ShieldCheck, Sparkles } from "lucide-react";
import type { PromotionDetailContent, PromotionDetailId } from "@/app/types/promotions";
import {
  usePromotionClaimStatus,
  usePromotionDetail,
  useSubmitPromotionClaim,
} from "@/app/hooks/api/promotions";
import { EmptyState } from "@/app/components/ui/StatusState";
import { ResourceGate } from "@/app/components/ui/ResourceGate";
import { useT } from "@/lib/i18n/I18nProvider";
import { useAuth } from "@/app/components/auth/AuthProvider";
import { useAuthUI } from "@/context/AuthUIContext";
import { useToast } from "@/context/ToastContext";
import { PromotionClaimConfirmDialog } from "./PromotionClaimConfirmDialog";
import { PromotionClaimSuccessDialog } from "./PromotionClaimSuccessDialog";
import type { PromotionClaimStatusResponse } from "@/app/types/promotions";
import { messageFromBody } from "@/lib/api/http";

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
  const { isAuthenticated } = useAuth();
  const { openLogin } = useAuthUI();
  const { showToast } = useToast();
  const { mutate } = useSWRConfig();
  const claimStatus = usePromotionClaimStatus(content.id);
  const { submit, submitting } = useSubmitPromotionClaim(content.id);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const title = withoutEmoji(content.bannerTitle);
  const claimed = claimStatus.data?.claimed === true;

  const openClaimFlow = useCallback(() => {
    if (!isAuthenticated) {
      showToast(t("detail.claimLoginRequired"), "error");
      openLogin();
      return;
    }
    setConfirmOpen(true);
  }, [isAuthenticated, openLogin, showToast, t]);

  const handleConfirmClaim = useCallback(async () => {
    const res = await submit();
    if (!res.ok) {
      const msg =
        res.error.body && typeof res.error.body === "object"
          ? messageFromBody(res.error.body) ?? res.error.message
          : res.error.message;
      showToast(msg || t("detail.claimFailed"), "error");
      if (res.error.status === 401) {
        setConfirmOpen(false);
        openLogin();
      }
      if (res.error.status === 409) {
        claimStatus.refresh();
        setConfirmOpen(false);
      }
      return;
    }

    const nextStatus: PromotionClaimStatusResponse = {
      ok: true,
      promotionId: content.id,
      claimed: true,
      claimedAt: res.data.claimedAt,
    };
    claimStatus.setData(nextStatus);
    setConfirmOpen(false);
    setSuccessMessage(res.data.message);
    void mutate((key) => Array.isArray(key) && key[0] === "my-promotions");
  }, [claimStatus, content.id, mutate, openLogin, showToast, submit, t]);

  return (
    <>
      <article className="promotion-detail-card member-content bg-[var(--member-shell)] mx-auto w-full max-w-[560px] overflow-hidden rounded-[26px] border-0 lg:grid lg:max-w-none lg:grid-cols-2 lg:items-start lg:rounded-md">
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

        <div className="space-y-4 p-5 lg:flex lg:flex-col lg:p-8">
          <div className="space-y-1.5">
            <span className="primary-badge rounded-full inline-flex items-center gap-1.5 px-3 py-1 text-xs font-black">
              <Sparkles className="w-3.5 h-3.5" />
              {t("detail.heading")}
            </span>
            <h2 className="text-lg font-black text-[var(--text-primary)] sm:text-xl">{title}</h2>
            {content.bannerSubtitle ? (
              <p className="text-xs leading-relaxed text-[var(--member-secondary)] sm:text-sm">
                {withoutEmoji(content.bannerSubtitle)}
              </p>
            ) : null}
          </div>

          {content.blocks.map((block, index) => {
            const bullets = block.bullets?.map(withoutEmoji).filter(Boolean);
            return (
              <div
                key={`${block.title}-${index}`}
                className="space-y-2 rounded-2xl p-3.5 surface"
              >
                <span className="flex items-center gap-1.5 text-xs font-extrabold text-[var(--text-primary)]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--member-secondary)]" />
                  {withoutEmoji(block.title)}
                </span>
                {block.description ? (
                  <p className="text-xs leading-relaxed text-[var(--member-secondary)]">{withoutEmoji(block.description)}</p>
                ) : null}
                {bullets && bullets.length > 0 ? (
                  <ul className="list-inside list-disc space-y-1.5 text-xs text-[var(--member-secondary)]">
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

          <p className="text-[11px] leading-relaxed text-[var(--member-secondary)]">{withoutEmoji(content.footerNote)}</p>

          <div className="flex justify-center pt-1 lg:mt-auto lg:justify-end lg:pt-3">
            <button
              type="button"
              disabled={claimed || submitting || claimStatus.status === "loading"}
              onClick={openClaimFlow}
              className="button-dark-purple min-h-11 min-w-[9.5rem] cursor-pointer px-6 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-55"
            >
              {claimed ? t("detail.claimed") : t("detail.claim")}
            </button>
          </div>
        </div>
      </article>

      <PromotionClaimConfirmDialog
        open={confirmOpen}
        loading={submitting}
        promotionTitle={title}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => void handleConfirmClaim()}
      />

      <PromotionClaimSuccessDialog
        open={successMessage !== null}
        message={successMessage ?? ""}
        onClose={() => setSuccessMessage(null)}
      />
    </>
  );
}
