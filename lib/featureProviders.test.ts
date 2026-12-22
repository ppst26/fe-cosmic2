import test from "node:test";
import assert from "node:assert/strict";
import { catalogEntries, matchingProviders } from "./api/featureProviders";

test("reference categories use unique links and preserve local art", () => {
  for (const [category, count] of [["slot",61],["fish",11],["card",6],["casino",20],["sport",13]] as const) {
    const list = catalogEntries(category);
    assert.equal(list.length,count);
    assert.equal(new Set(list.map(row=>row.href)).size,count);
    assert.equal(new Set(list.map(row=>row.key)).size,count);
  }
  const pg = catalogEntries("slot",[{key:"pg-soft",title:"PG Soft",image:"local",href:"/slots/pg-soft"}])[0];
  assert.equal(pg.localKey,"pg-soft");
  assert.equal(pg.href,"/slots/pgsoft");
  assert.equal(pg.image,"local");
});

test("provider search keeps direct lobby links separate from categories", () => {
  assert.equal(matchingProviders("jili").length,2);
  assert.equal(matchingProviders("WE CASINO")[0].href,"/casino/wecasino");
  assert.equal(matchingProviders("FB Sport")[0].href,"/sport/fb_sport");
  assert.equal(matchingProviders("SA Gaming")[0].href,"/play/SAGAME?gameCode=lobby&title=SA+Gaming&provider=SA+Gaming");
});

import { pgGames } from "./api/pgCatalog";
import { memberGameLink } from "./memberGameLink";

test("PG Soft cards preserve display order, codes and provider query", () => {
  assert.equal(pgGames.length,178);
  assert.equal(new Set(pgGames.map(row => row.id)).size,178);
  assert.equal(memberGameLink(pgGames[0]), "/play/PGSOFT?gameCode=treasures-aztec&title=Treasures+of+Aztec&provider=PG+Soft");
  assert.equal(pgGames[47].title, "Wild Ape #3258");
  assert.equal(pgGames.at(-1)?.id, "poker-kingdom");
});

import { gamesByPath, searchCatalog } from "./api/catalogGames";

test("every provider destination and game resolves with its reference identity", () => {
  const links = (["slot", "fish", "card", "casino", "sport"] as const)
    .flatMap(category => catalogEntries(category).map(entry => entry.href));
  const direct = links.filter(path => path.startsWith("/play/"));
  assert.equal(direct.length, 29);
  assert.equal(direct.filter(path => new URL(path,"https://local").searchParams.get("gameCode") !== "lobby").length, 14);
  assert.deepEqual(links.filter(path => !direct.includes(path)).sort(), [...gamesByPath.keys()].sort());
  assert.equal([...gamesByPath.values()].filter(rows => rows.length === 0).length, 13);
  const games = [...gamesByPath.values()].flat();
  assert.equal(games.length, 5701);
  assert.equal(new Set(games.map(row => row.providerId + ":" + row.id)).size, games.length);
  for (const row of games) {
    const url = new URL(memberGameLink(row), "https://local");
    assert.equal(decodeURIComponent(url.pathname), "/play/" + row.providerId);
    assert.equal(url.searchParams.get("gameCode"), row.id);
    assert.equal(url.searchParams.get("title"), row.title);
    assert.equal(url.searchParams.get("provider"), row.providerTitle);
  }
  assert.equal(searchCatalog("pg").length, 0);
  assert.ok(searchCatalog("TREASURES OF AZTEC").some(row => row.game.id === "treasures-aztec"));
});
