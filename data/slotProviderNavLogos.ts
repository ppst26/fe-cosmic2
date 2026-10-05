/** โลโก้แนวนอนสำหรับแถบค่ายซ้าย (จาก glass/public/provider logo) */

export const PROVIDER_LOGO_DIR = "/provider%20logo";

/** คีย์ = PROVIDERS[].id */
export const SLOT_PROVIDER_NAV_LOGOS: Record<string, string> = {
  pg: "logo-horizontal-dark-smm-pg-soft.webp",
  askme: "logo-horizontal-dark-wt-rich88.webp",
  sunni: "logo-horizontal-dark-sm-kingmaker.webp",
  jili: "logo-horizontal-dark-wt-jili.webp",
  nextspin: "logo-horizontal-dark-wt-red-tiger.webp",
  letsgo: "logo-horizontal-dark-sm-hot-dog.webp",
  pp: "pp.webp",
  ses: "logo-horizontal-dark-wt-fa-chai.webp",
  amigo: "logo-horizontal-dark-wt-advant-play.webp",
  habanero: "logo-horizontal-dark-wt-habanero.webp",
  vertex: "logo-horizontal-dark-wt-joker.webp",
  bng: "logo-horizontal-dark-sm-ygr.webp",
};

export function slotProviderNavLogoSrc(providerId: string): string | undefined {
  const file = SLOT_PROVIDER_NAV_LOGOS[providerId];
  if (!file) return undefined;
  return `${PROVIDER_LOGO_DIR}/${file}`;
}
