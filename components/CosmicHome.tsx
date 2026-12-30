"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronRight, Heart, LayoutGrid, ArrowDownToLine, ArrowUpFromLine, House, Zap, Flame, Fish, Trophy, Ticket, Spade } from "lucide-react";
import { GAMING_CATEGORIES, lobbyCategoryForPath } from "@/lib/gamingCategories";
import Link, { useLocale, usePathname, useRouter } from "@/lib/i18n/navigation";
import { useT } from "@/lib/i18n/I18nProvider";
import { art } from "@/app/data/cm2Art";
import { getCategoryMenuIconSrc, MENU_ICON_SRC } from "@/app/data/menuIconAssets";
import type { CategoryItem } from "@/app/types/lobby";
import { useAuth } from "@/app/components/auth/AuthProvider";
import { useDesktopHubModal } from "@/app/components/hub/DesktopHubModalProvider";
import { useFavorites } from "@/app/hooks/api/favorites";
import { useRequireAuthAction } from "@/app/hooks/useRequireAuthAction";
import { useDeposit } from "@/context/DepositContext";
import { useCouponUI } from "@/context/CouponUIContext";
import { catalogEntries } from "@/lib/api/featureProviders";
import type { LobbyContent } from "@/lib/api/lobby";
import type { GameSectionData } from "@/app/types/lobby";
import { HeroSection } from "./HeroBanner";
import { MarqueeTicker } from "./MarqueeTicker";
import { HallOfFame } from "./HallOfFame";
import { ProvidersSection } from "./ProvidersSection";
import { LobbyActivitiesWidget, LobbyPromotionsWidget } from "./JackpotSidebar";
import { HotJackpotRecommend } from "./HotJackpotRecommend";
import { MostOnlineSection } from "./MostOnlineSection";
import { HomeScreenShortcutPromo } from "@/app/components/home/HomeScreenShortcutPromo";

const categoryIcons = { home: House, casino: Zap, slots: Flame, fishing: Fish, sports: Trophy, lottery: Ticket, cards: Spade };

const rows = {
  slots: { category:"slot", start:26, keys:["pgsoft","live22","royal","joker","ambgaming","fachai","afb1188_slot","jili","cq9","habanero","pragmatic_slot","ygr"] },
  casino: { category:"casino", start:38, keys:["SAGAME","SEXY","DREAM","PRAGMATIC_LIVECASINO","OFALIVE","WM","MICRO_LIVECASINO","ALLBET","PRETTY","EVOLUTION","yeebet","VIVO"] },
  fish: { category:"fish", start:50, keys:["slotxo","fachai","cq9","ygr","askmebet","goldy","simpleplay","spade"] },
  sport: { category:"sport", start:58, keys:["SBO","UFABET","SABASPORTS","AMBSPORTBOOK","AFB1188","fb_sport","LALIKA","sport-lim"] },
} as const;
const featuredIds = {
  casino: ["sa","ae","dream","pragmatic","mt","wm","mg","allbet","pretty","evo","yb","vivo"].map(id=>"provider-"+id),
  fish: ["xo","fc","cq9","ygr","amb","goldy","simpleplay","spade"].map(id=>"fishing-"+id),
  sport: ["sbobet","ufabet","saba","amb","afb88","fb","laliga","lim"].map(id=>"sport-"+id),
};
const hotArt: Record<string,number> = {
  "Super Ace":79,"Lucky Neko":80,"Mahjong Ways":81,"Wild Bounty Showdown":82,
  "Win Win Neko":83,"Boxing King":84,"Devil's Cross":85,"Songkran Splash":86,
};

function Covers({section,kind}:{section:GameSectionData;kind:keyof typeof rows | "hot"}) {
  const t = useT("home");
  const en = useLocale() === "en";
  const { requireAuth } = useRequireAuthAction();
  const row = kind === "hot" ? null : rows[kind];
  const favorites = useFavorites("providers:" + row?.category);
  const providers = row ? catalogEntries(row.category) : [];
  // Display the design's covers in order while retaining lobby-supplied launch URLs.
  const cards: {key:string;title:string;href:string;coverSrc?:string}[] = row ? row.keys.flatMap((key,i) => {
    const provider = providers.find(p => p.key === key);
    const featured = kind === "slots" || kind === "hot"
      ? section.games.find(g => g.href === provider?.href)
      : section.games.find(g => g.id === featuredIds[kind][i]);
    const item = featured ?? provider;
    return item ? [{title:item.title,href:item.href,key,coverSrc:art[row.start+i]}] : [];
  }) : section.games.map(game => ({...game,key:game.id,coverSrc:art[hotArt[game.title]] ?? game.coverSrc}));
  const destination = section.viewAllHref ?? (row ? GAMING_CATEGORIES[row.category].basePath : "/slots/popular");
  const title = section.titleKey ? t(section.titleKey) : section.title;
  return <section className="panel group-row">
    <div className="heading flex items-center gap-2"><span><LayoutGrid size={20}/></span>
      <h2>{title}</h2>
      <Link className="more" href={destination} scroll={false}>
        {en ? "View all" : "ดูทั้งหมด"}<ChevronRight size={16}/>
      </Link>
    </div>
    <div className={"covers "+kind} tabIndex={0} aria-label={title}>
      {cards.map(card => <div className="relative min-w-0" key={card.key}>
        <Link className="cover" href={card.href} prefetch={false} title={card.title}
          onClick={e => { if(card.href.startsWith("/play/") && !requireAuth()) e.preventDefault(); }}>
          {card.coverSrc && <Image src={card.coverSrc} alt={card.title} width={460} height={500}
            sizes="(max-width: 767px) 29vw, (max-width: 1279px) 15vw, 12vw"/>}
          {(!row || !card.coverSrc) && <small>{card.title}</small>}
        </Link>
        {row && <button className="fav" aria-label={(en?"Favorite ":"รายการโปรด ")+card.title}
          aria-pressed={favorites.selected(card.key)} onClick={() => favorites.toggle(card.key)}><Heart size={14}/></button>}
      </div>)}
    </div>
  </section>;
}

function WalletActions() {
  const { openDeposit, openWithdraw } = useDeposit();
  const en = useLocale() === "en";
  return <div className="cm2-wallet-actions flex gap-2">
    <button className="lime action flex-1" onClick={() => openDeposit()}>
      <ArrowDownToLine size={17}/>{en ? "Deposit" : "ฝากเงิน"}
    </button>
    <button className="tile action flex-1" onClick={() => openWithdraw()}>
      <ArrowUpFromLine size={17}/>{en ? "Withdraw" : "ถอนเงิน"}
    </button>
  </div>;
}

function useLobbyNavigation(items:CategoryItem[], active:string) {
  const wheel = active === "wheel";
  const home = active === "home";
  const en = useLocale() === "en";
  const t = useT("home");
  const {openHub} = useDesktopHubModal();
  const {requireAuth} = useRequireAuthAction();
  const {openCoupon} = useCouponUI();
  const router = useRouter();
  const actions = [
    ["referral","แนะนำเพื่อน","Referrals",()=>openHub("referral")],
    ["check-in","เช็คอิน","Check-in",()=>openHub("check-in")],
    ["wheel","วงล้อ","Wheel",()=>router.push("/wheel")],
    ["gems","ร้านค้าเพชร","Gems store",()=>openHub("gems-store")],
    ["coupon","คูปอง","Coupons",()=>{ if (requireAuth()) openCoupon(); }],
    ["rank","ระดับ VIP","VIP",()=>openHub("vip")],
    ["promotions","โปรโมชั่น","Promos",()=>router.push("/promotions")],
    ["cashback","คืนยอด","Cashback",()=>openHub("cashback")],
    ["activities","กิจกรรม","Activities",()=>openHub("activities")],
  ] as const;
  function shortcut(index:number, quick = false) {
    const [icon,th,label,click] = actions[index];
    return <button key={icon} className={icon === "wheel" && wheel ? "tile current" : "tile"} aria-current={icon === "wheel" && wheel ? "page" : undefined} onClick={() => click()}><Image alt="" className={quick?"":"symbol"} src={MENU_ICON_SRC[icon]} width={48} height={48} sizes={quick ? "48px" : "32px"}/>{en?label:th}</button>;
  }
  const quickActions = [7,0,3,1].map(index => shortcut(index, true));
  const categories = items.map(cat => {
    const Icon = categoryIcons[cat.id];
    return <button key={cat.id}
      aria-current={cat.id === active ? "page" : undefined}
      className={"tile cat"+(cat.id === active?" current":"")}
      onClick={() => cat.id === "home" && home ? window.scrollTo({top:0,behavior:"smooth"}) : router.push(cat.href, {scroll:cat.id === "home" || cat.id === "lottery"})}>
      <Image alt="" className="symbol" src={getCategoryMenuIconSrc(cat.id)} width={32} height={32} sizes="32px"/>
      <Icon className="category-line-icon" size={20} aria-hidden />{t(cat.labelKey)}
    </button>;
  });
  const sidebar = <aside className="side hidden lg:block" aria-label={en ? "Main navigation" : "เมนูหลัก"}>
        {categories}<hr/>{[0,1,2,3,4,5].map(i=>shortcut(i))}
        <button className="tile offer mt-4" onClick={()=>openHub("vip")}><Image alt="" className="symbol" src={MENU_ICON_SRC.rank} width={64} height={64} sizes="64px"/><b>{en?"Upgrade VIP":"อัปเกรด VIP"}</b><small>{en?"View privileges":"ดูสิทธิพิเศษ"}</small></button>
      </aside>;
  return { sidebar, categories, quickActions, en };
}

export function LotterySidebar({items}:{items:CategoryItem[]}) {
  const {sidebar} = useLobbyNavigation(items,"lottery");
  return <div className="cm2 cm2-home hidden lg:block">{sidebar}</div>;
}

export function CosmicHome({content,items,children}:React.PropsWithChildren<{content:LobbyContent;items:CategoryItem[]}>) {
  const path = usePathname();
  const category = lobbyCategoryForPath(path);
  const wheel = path === "/wheel";
  const lottery = path === "/lottery";
  const home = path === "/";
  const active = lottery ? "lottery" : wheel ? "wheel" : category?.lobbyCategoryId ?? "home";
  const tabs = useRef<HTMLElement>(null);
  useEffect(() => {
    const track = tabs.current;
    const selected = track?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!track || !selected) return;
    if (category && track.getBoundingClientRect().bottom < 80) {
      track.scrollIntoView({ block: "start" });
    }
    const offset = selected.getBoundingClientRect().left - track.getBoundingClientRect().left;
    if (offset < 0 || offset + selected.offsetWidth > track.clientWidth) {
      track.scrollLeft += offset - (track.clientWidth - selected.offsetWidth) / 2;
    }
  }, [active, category, path]);
  const {isAuthenticated} = useAuth();
  const { sidebar, categories, quickActions, en } = useLobbyNavigation(items, active);
  function group(kind:keyof typeof rows | "hot",id:string=kind) {
    const section = content.games.sections.find(s=>s.id==="section-"+id);
    return section && <Covers section={section} kind={kind}/>;
  }
  return <div className="cm2 cm2-home" data-view={home ? "home" : wheel ? "wheel" : lottery ? "lottery" : "games"}>
    <MarqueeTicker messages={content.announcements}/>
    <div className="wrap shell">
      {sidebar}
      <main className="flex min-w-0 flex-col gap-3">
        <div className="lobby">
          <div className="flex min-w-0 flex-col gap-3">
            {isAuthenticated && <div className="xl:hidden"><WalletActions/></div>}
            {wheel ? <div className="cm2-wheel min-w-0">{children}</div> : <>
            <HeroSection />
            <div className="shortcuts grid grid-cols-4 gap-2 xl:hidden">{quickActions}</div>
            <nav ref={tabs} className="categories flex gap-2 overflow-x-auto">{categories}</nav>
            {category || lottery ? (
              <div className="cm2-category min-w-0" key={path}>{children}</div>
            ) : <>
            {group("slots")}{group("casino")}
            <div className="grid gap-3 md:grid-cols-2">{group("fish","fishing")}{group("sport","sports")}</div>
            <HotJackpotRecommend data={content.hotJackpots}/>
            <MostOnlineSection items={content.mostOnline}/>
            {group("hot")}
            <HomeScreenShortcutPromo/>
            </>}
            </>}
            {home && <div className="panel"><HallOfFame datasets={content.hallOfFame}/></div>}
          </div>
          <aside className={home ? "rail flex flex-col gap-3" : "rail hidden flex-col gap-3 xl:flex"}>
            {isAuthenticated && <div className="hidden xl:block"><WalletActions/></div>}
            <section className="panel hidden xl:block">
              <h2 className="heading">{en?"Quick access":"เมนูลัด"}</h2>
              <div className="shortcuts grid grid-cols-2 gap-2">{quickActions}</div>
            </section>
            <LobbyActivitiesWidget tournaments={content.tournaments}/>
            <LobbyPromotionsWidget/>
          </aside>
        </div>
        {home && <>
        <ProvidersSection/>
        </>}
      </main>
    </div>
  </div>;
}
