"use client";

import { useState } from "react";
import { HOT_GAMES_FEATURED_ITEMS } from "@/app/data/hotGamesFeaturedData";
import { useRequireAuthAction } from "@/app/hooks/useRequireAuthAction";
import { GamingListHeader } from "@/components/gaming/GamingListHeader";
import { useT } from "@/lib/i18n/I18nProvider";
import Link, { useLocale } from "@/lib/i18n/navigation";

export default function PopularGamesPage() {
  const [query, setQuery] = useState("");
  const { requireAuth } = useRequireAuthAction();
  const home = useT("home");
  const games = useT("games");
  const en = useLocale() === "en";
  const visible = HOT_GAMES_FEATURED_ITEMS.filter(game =>
    [game.title, game.provider].some(value => value?.toLowerCase().includes(query.trim().toLowerCase()))
  );
  return <div className="flex min-w-0 flex-col gap-2">
    <GamingListHeader title={home("sections.hotGames")}
      countLabel={games("providerGames.gameCount", {count:visible.length})}
      backHref="/" backLabel={en ? "Home" : "กลับหน้าหลัก"}
      searchValue={query} onSearchChange={setQuery} searchPlaceholder={games("providerGames.searchPlaceholder")}/>
    {!visible.length && <p role="status">{en ? "No games found" : "ไม่พบเกม"}</p>}
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8">
      {visible.map(game => <Link key={game.id} className="cover" href={game.href} prefetch={false}
        onClick={event => {if (!requireAuth()) event.preventDefault();}}>
        {game.coverSrc && <img src={game.coverSrc} alt="" loading="lazy"/>}
        <small>{game.title}</small>
      </Link>)}
    </div>
  </div>;
}
