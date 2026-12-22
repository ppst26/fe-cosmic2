"use client";

import { useRequireAuthAction } from "@/app/hooks/useRequireAuthAction";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import Link, { useLocale, useRouter } from "@/lib/i18n/navigation";
import { useProviderSearch, useMemberGameSearch } from "@/app/hooks/api/featureProviders";
import { memberGameLink } from "@/lib/memberGameLink";
import { Popover, PopoverAnchor, PopoverContent } from "@/components/ui/popover";

export function FeatureSearch() {
  const { requireAuth } = useRequireAuthAction();
  const [text, setText] = useState("");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const en = useLocale() === "en";
  const label = en ? "Search games or providers" : "ค้นหาเกมหรือค่าย";
  useEffect(() => {
    const timer = setTimeout(() => setQuery(text.trim()), 250);
    return () => clearTimeout(timer);
  }, [text]);
  const providers = useProviderSearch(query);
  const results = useMemberGameSearch(query);
  const href = "/search?q=" + encodeURIComponent(text.trim());
  return <Popover open={open && text.trim().length >= 3} onOpenChange={setOpen}>
    <PopoverAnchor asChild>
      <form role="search" className="ml-4 hidden min-w-0 max-w-[18rem] flex-1 items-center gap-2 rounded-[var(--radius-control)] bg-[var(--bg-input)] px-3 py-2 xl:flex"
        onSubmit={e => { e.preventDefault(); if (text.trim().length >= 3) { setOpen(false); router.push(href); } }}>
        <Search aria-hidden size={18}/>
        <input type="search" className="min-w-0 flex-1 text-sm outline-none" value={text} aria-label={label} placeholder={label} onFocus={() => setOpen(true)} onChange={event => { setText(event.target.value); setOpen(true); }}/>
      </form>
    </PopoverAnchor>
    <PopoverContent align="start" onOpenAutoFocus={e => e.preventDefault()} className="max-h-[60vh] w-80 overflow-auto p-2">
      {query === text.trim() && providers.slice(0, 5).map(item => (
        <Link key={item.href} href={item.href} prefetch={false} onClick={e => { setOpen(false); if (item.href.startsWith("/play/") && !requireAuth()) e.preventDefault(); }}
          className="flex justify-between gap-2 rounded-[var(--radius-control)] p-2 hover:bg-[var(--surface-hover)]">
          {item.title}<small className="text-[var(--text-secondary)]">{item.category}</small>
        </Link>
      ))}
      {query !== text.trim() || results.status === "loading" ? <p role="status">…</p> :
        results.error ? <button onClick={results.refresh}>{en ? "Retry" : "ลองอีกครั้ง"}</button> :
        results.data?.items.length ? results.data.items.slice(0,8).map(({game,provider}) =>
          <Link key={game.providerId + ":" + game.id} prefetch={false} onClick={e => { setOpen(false); if (!requireAuth()) e.preventDefault(); }} href={memberGameLink(game,provider)}
            className="block rounded-[var(--radius-control)] p-2 hover:bg-[var(--surface-hover)]">
            {game.title}<small className="block text-[var(--text-secondary)]">{provider}</small>
          </Link>) : providers.length ? null : <p className="p-2">{en ? "No games found" : "ไม่พบเกม"}</p>}
      <Link className="block p-2 text-center text-sm text-[var(--accent-primary)]" href={href} onClick={() => setOpen(false)}>{en ? "See all results" : "ดูผลการค้นหาทั้งหมด"}</Link>
    </PopoverContent>
  </Popover>;
}
