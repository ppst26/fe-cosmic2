import assert from "node:assert/strict";
import { test } from "node:test";
import { categoryOf, matchesStatus, type Market } from "./hubFilters";

test("lottery categories and countdown boundaries", () => {
  const market = { href: "/lottery/yiki-5", status: "open", countdownLabel: "00:05:00" } as Market;
  assert.equal(categoryOf(market), "online");
  assert.equal(matchesStatus(market, "soon"), true);
  assert.equal(matchesStatus({...market, countdownLabel: "00:05:01"}, "soon"), false);
  assert.equal(matchesStatus({...market, status: "closed"}, "soon"), false);
  assert.equal(matchesStatus({...market, status: "closed"}, "open"), false);
  assert.equal(categoryOf({...market, href: "/lottery/thai-government"}), "thai");
  assert.equal(categoryOf({...market, href: "/lottery/hanoi-special"}), "foreign");
  assert.equal(categoryOf({...market, href: "/lottery/nikkei"}), "stocks");
});
