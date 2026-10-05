export interface LobbyTournamentSectionItem {
  id: string;
  brandLabel: string;
  description: string;
  imageSrc: string;
  href?: string;
}

export const LOBBY_TOURNAMENTS_SECTION: LobbyTournamentSectionItem[] = [
  {
    id: "sport-win",
    brandLabel: "Sport Win",
    description: "ทัวร์นาเมนต์กีฬา",
    imageSrc: "/tournament/sport-win.avif",
    href: "/sport",
  },
  {
    id: "slot-win",
    brandLabel: "Slot Win",
    description: "ทัวร์นาเมนต์สล็อต",
    imageSrc: "/tournament/slot-win.avif",
    href: "/slots",
  },
  {
    id: "esport",
    brandLabel: "Esport",
    description: "อีสปอร์ต",
    imageSrc: "/tournament/esport.webp",
    href: "/sport",
  },
  {
    id: "esport2",
    brandLabel: "Esport 2",
    description: "กิจกรรมพิเศษ",
    imageSrc: "/tournament/esport2.webp",
    href: "/promotions",
  },
];
