import type { GamingCategoryId } from "@/lib/gamingCategories";
import type { GamingProviderEntry } from "@/lib/gamingProviders";
import { fetchGamingProviders } from "./gamingProviders";

// Public provider links in the category grids. Uppercase codes launch a lobby.
const catalog: Record<GamingCategoryId, [string, string][]> = {
  slot: [
    ["pgsoft","PG Soft"],
    ["jili","Jili"],
    ["nextspin","Nextspin"],
    ["live22","Live22"],
    ["royal","Royal Slot Gaming"],
    ["slotxo","Slotxo"],
    ["joker","Joker123"],
    ["ambgaming","SpinGo"],
    ["fachai","Fachai"],
    ["afb1188_slot","AFB1188 (Slot)"],
    ["cq9","CQ9 (Slot)"],
    ["ygr","YGR"],
    ["manna","Mannaplay"],
    ["sexy_slot","Sexy Slot"],
    ["pragmatic_slot","Pragmatic Play (Slot)"],
    ["octoplay","Octoplay"],
    ["micro","Micro Gaming (Slot)"],
    ["askmeslot","Askmeslot"],
    ["spade","Spade Gaming"],
    ["relax","Relax Gaming"],
    ["i8","I8"],
    ["evoplay","Evoplay"],
    ["yggdrasil","Yggdrasil Gaming"],
    ["ameba","Ameba"],
    ["cg","Creative Gaming"],
    ["askmebet","Askmebet"],
    ["5g_games","5G Games"],
    ["ace333","Ace333"],
    ["rich88","Rich88"],
    ["netent","Netent"],
    ["redtiger","Red Tiger"],
    ["simpleplay","Simple Play"],
    ["hacksaw","Hacksaw"],
    ["wmslot","WMSlot"],
    ["nolimit","Nolimit city"],
    ["dragongaming","Dragon Gaming"],
    ["advant","Advant Play"],
    ["goldy","Goldy"],
    ["booming","Booming"],
    ["759gaming","759 Gaming"],
    ["funky","Funky Games"],
    ["habanero","Habanero"],
    ["ninesgame","Nines Game"],
    ["expanse","Expanse"],
    ["bigpot","Bigpot"],
    ["wazdan","Wazdan"],
    ["funta","Funta"],
    ["booongo","Booongo"],
    ["kagame","KA Gaming"],
    ["hotdog","Hotdog"],
    ["mimi","Mimi gaming"],
    ["1up_spin","1Up Spin"],
    ["bigtime","BigTime Gaming"],
    ["eazygaming","Eazy Gaming"],
    ["jimi","Jimi Gaming"],
    ["sunni","Sunni Games"],
    ["hecticplay","Hectic Play"],
    ["mancala","Mancala Gaming"],
    ["peternsons","Peter & Sons"],
    ["slotopia","Slotopia"],
    ["clotplay","ClotPlay"],
  ],
  card: [
    ["ambpoker","Ambpoker"],
    ["kingmaker","King Midas"],
    ["kingpoker","KingPoker"],
    ["ksgame","KS Game"],
    ["mikiworld","Miki Worlds"],
    ["miniluck","Miniluck"],
  ],
  fish: [
    ["jili","Jili"],
    ["slotxo","Slotxo"],
    ["fachai","Fachai"],
    ["cq9","CQ9 (Slot)"],
    ["ygr","YGR"],
    ["spade","Spade Gaming"],
    ["askmebet","Askmebet"],
    ["simpleplay","Simple Play"],
    ["goldy","Goldy"],
    ["funky","Funky Games"],
    ["kagame","KA Gaming"],
  ],
  casino: [
    ["SAGAME","SA Gaming"],
    ["DREAM","Dream Gaming"],
    ["PRAGMATIC_LIVECASINO","Pragmatic Play (Live Casino)"],
    ["CQ9_LIVECASINO","Motivation"],
    ["WM","WM Casino"],
    ["MICRO_LIVECASINO","Micro Gaming (Live Casino)"],
    ["ALLBET","AllBet"],
    ["SEXY","Sexy Gaming"],
    ["PRETTY","Pretty Gaming"],
    ["AGGAME","Choice"],
    ["BIGGAME","Big Gaming"],
    ["BETGAME","BetgamesTV"],
    ["EVOLUTION","Evolution"],
    ["ONCASINO","ONCasino"],
    ["VIVO","Vivo Gaming"],
    ["ONEPOWER","One Power"],
    ["OFALIVE","MT Live"],
    ["afb1188_livecasino","AFB1188 (Live Casino)"],
    ["wecasino","WE Casino"],
    ["yeebet","Yeebet"],
  ],
  sport: [
    ["AFB1188","AFB1188"],
    ["AMBSPORTBOOK","AMB sportbook"],
    ["UFABET","Ufabet+"],
    ["LALIKA","Lalika"],
    ["SABASPORTS","Saba Sport"],
    ["SBO","Sbobet"],
    ["UMBET","Umbet"],
    ["MUAYPAKYOK","Muaypakyok"],
    ["TFGAME","TF Gaming"],
    ["GA28","GA28"],
    ["COCKFIGHT","Cockfight"],
    ["AOG","AOG"],
    ["fb_sport","FB Sport"],
  ],
};

const lobbyCodes: Record<string, string> = {
  PRAGMATIC_LIVECASINO: "404", CQ9_LIVECASINO: "GINKGO01", WM: "101",
  MICRO_LIVECASINO: "MGL_GRAND_LobbyAll", ALLBET: "B001", SEXY: "MX-LIVE-001",
  PRETTY: "BAC", BIGGAME: "1001", BETGAME: "6", EVOLUTION: "Lobby",
  VIVO: "2", ONEPOWER: "Lobby", SBO: "SportsBook", AOG: "CMCOCKFIGHT01",
};
const routes = { casino: "casino", sport: "sport", slot: "slots", card: "cards", fish: "fishing" };
const aliases: Record<string,string> = {
  ambgaming: "spingo", pragmatic_slot: "pragmatic", "5g_games": "5g-gaming",
  octoplay: "octopplay", micro: "microgaming", spade: "spadegaming",
  relax: "relax-gaming", i8: "i8games", cg: "creative-gaming",
  nolimit: "nolimit-city", advant: "advant-play", booming: "booming-games",
  funky: "funky-games", kagame: "ka-gaming", mimi: "mimi-gaming",
  bigtime: "big-time-gaming", jimi: "jimi-gaming", sunni: "sunni-games",
  kingmaker: "king-midas", SAGAME: "provider-sa", DREAM: "provider-dream",
  PRAGMATIC_LIVECASINO: "provider-pragmatic", WM: "provider-wm",
  MICRO_LIVECASINO: "provider-mg", ALLBET: "provider-allbet", PRETTY: "provider-pretty",
  BETGAME: "provider-betgames", EVOLUTION: "provider-evo", VIVO: "provider-vivo",
  OFALIVE: "provider-mt", yeebet: "provider-yb", AMBSPORTBOOK: "amb",
  SABASPORTS: "saba", SBO: "sbobet", fb_sport: "fb",
};
const fishAliases: Record<string,string> = { slotxo: "xo", fachai: "fc", funky: "fungy", spade: "spade" };
const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g,"");

export function catalogEntries(category: GamingCategoryId, local: GamingProviderEntry[] = []) {
  return catalog[category].map(([key,title]) => {
    const alias = (category === "fish" && fishAliases[key]) || aliases[key] || key;
    const item = local.find(p => normalize(p.key) === normalize(alias))
      ?? local.find(p => normalize(p.title) === normalize(title));
    const href = /^[A-Z]/.test(key)
      ? "/play/" + key + "?" + new URLSearchParams({gameCode:lobbyCodes[key] ?? "lobby",title,provider:title})
      : "/" + routes[category] + "/" + key;
    return { ...item, key, title, href, localKey: item?.key ?? key };
  });
}

export async function featureProviders(category: GamingCategoryId) {
  const result = await fetchGamingProviders(category);
  if (!result.ok) return result;
  const data = catalogEntries(category,result.data);
  return { ...result, data };
}

const searchable = (Object.keys(routes) as GamingCategoryId[]).flatMap(category =>
  catalogEntries(category).map(item => ({...item,category})));

export function matchingProviders(term: string) {
  const q = term.trim().toLowerCase();
  return q.length < 3 ? [] : searchable.filter(p => p.title.toLowerCase().includes(q) || p.key.toLowerCase().includes(q));
}
