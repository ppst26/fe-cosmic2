/** โลโก้แนวนอนสำหรับแถบค่ายซ้าย (จาก glass/public/provider logo) */

export const PROVIDER_LOGO_DIR = "/slot%20provider%20logo";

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
  // id ใน slotProviderCoverData
  pragmatic: "pp.webp",
  cq9: "logo-horizontal-dark-wt-cq9.webp",
  evoplay: "logo-horizontal-dark-wt-evo-play.webp",
  goldy: "logo-horizontal-dark-wt-goldy.webp",
  joker: "logo-horizontal-dark-wt-joker.webp",
  netent: "logo-horizontal-dark-wt-netent-slot.webp",
  "pg-soft": "logo-horizontal-dark-smm-pg-soft.webp",
  "red-tiger": "logo-horizontal-dark-wt-red-tiger.webp",
  rich88: "logo-horizontal-dark-wt-rich88.webp",
  simpleplay: "logo-horizontal-dark-sp.webp",
  wmslot: "logo-horizontal-dark-wt-wm-slot.webp",
  "advant-play": "logo-horizontal-dark-wt-advant-play.webp",
  "fa-chai": "logo-horizontal-dark-wt-fa-chai.webp",
  hotdog: "logo-horizontal-dark-sm-hot-dog.webp",
  ygr: "logo-horizontal-dark-sm-ygr.webp",
};

/** โลโก้ค่ายยิงปลา — คีย์ = lastSegment ของ href (/fishing/[key]) · ค่ายที่ไม่มีไฟล์ = แสดงชื่อ */
export const FISH_PROVIDER_NAV_LOGOS: Record<string, string> = {
  cq9: "logo-horizontal-dark-wt-cq9.webp",
  goldy: "logo-horizontal-dark-wt-goldy.webp",
  simpleplay: "logo-horizontal-dark-sp.webp",
  ygr: "logo-horizontal-dark-sm-ygr.webp",
};

/** โลโก้ค่ายเกมไพ่ — คีย์ = lastSegment ของ href (/cards/[key]) */
export const CARD_PROVIDER_NAV_LOGOS: Record<string, string> = {
  joker: "logo-horizontal-dark-wt-joker.webp",
  "fa-chai": "logo-horizontal-dark-wt-fa-chai.webp",
  jili: "logo-horizontal-dark-wt-jili.webp",
};

export function providerNavLogoSrc(map: Record<string, string>, key: string): string | undefined {
  const file = map[key];
  return file ? `${PROVIDER_LOGO_DIR}/${file}` : undefined;
}

export function slotProviderNavLogoSrc(providerId: string): string | undefined {
  const file = SLOT_PROVIDER_NAV_LOGOS[providerId];
  if (!file) return undefined;
  return `${PROVIDER_LOGO_DIR}/${file}`;
}
