/**
 * โลโก้ค่ายสำหรับ marquee หน้าแรก — public/provider logo
 */

const PROVIDER_LOGO_DIR = "/slot%20provider%20logo";

export interface HomeProviderLogoItem {
  id: string;
  name: string;
  logoSrc: string;
  href: string;
}

function providerLogo(file: string): string {
  return `${PROVIDER_LOGO_DIR}/${file}`;
}

export const HOME_PROVIDER_LOGO_MARQUEE: HomeProviderLogoItem[] = [
  { id: "pp", name: "Pragmatic Play", logoSrc: providerLogo("pp.webp"), href: "/slots/pp" },
  { id: "pg-soft", name: "PG Soft", logoSrc: providerLogo("logo-horizontal-dark-smm-pg-soft.webp"), href: "/slots/pg" },
  { id: "jili", name: "JILI", logoSrc: providerLogo("logo-horizontal-dark-wt-jili.webp"), href: "/slots/jili" },
  { id: "cq9", name: "CQ9", logoSrc: providerLogo("logo-horizontal-dark-wt-cq9.webp"), href: "/slots" },
  { id: "habanero", name: "Habanero", logoSrc: providerLogo("logo-horizontal-dark-wt-habanero.webp"), href: "/slots/habanero" },
  { id: "evo-play", name: "Evo Play", logoSrc: providerLogo("logo-horizontal-dark-wt-evo-play.webp"), href: "/slots" },
  { id: "red-tiger", name: "Red Tiger", logoSrc: providerLogo("logo-horizontal-dark-wt-red-tiger.webp"), href: "/slots" },
  { id: "netent", name: "NetEnt", logoSrc: providerLogo("logo-horizontal-dark-wt-netent-slot.webp"), href: "/slots" },
  { id: "endorphina", name: "Endorphina", logoSrc: providerLogo("logo-horizontal-dark-wtm-endorphina.webp"), href: "/slots" },
  { id: "joker", name: "Joker", logoSrc: providerLogo("logo-horizontal-dark-wt-joker.webp"), href: "/slots/vertex" },
];
