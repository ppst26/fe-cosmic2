import assert from "node:assert/strict";
import test from "node:test";
import { isProtectedPath } from "./protectedPaths";

test("lottery: hub, results and rules are public; markets, rounds, play and slips need login", () => {
  for (const path of ["/lottery", "/lottery/results", "/lottery/results/x", "/lottery/rules/thai-government"]) {
    assert.equal(isProtectedPath(path), false, path);
  }
  for (const path of [
    "/lottery/thai-government",
    "/lottery/thai-government/2026-12-01",
    "/lottery/yiki-5",
    "/lottery/yiki-15/r1",
    "/lottery/laos",
    "/lottery/laos/round-1",
    "/lottery/slips",
    "/lottery/slips/abc",
    "/lottery/thai-government?tab=1",
  ]) {
    assert.equal(isProtectedPath(path), true, path);
  }
});

test("account, wallet and game-play pages need login; lobby pages do not", () => {
  for (const path of ["/vip", "/cashback", "/transactions", "/profile/account", "/play/slot-1"]) {
    assert.equal(isProtectedPath(path), true, path);
  }
  for (const path of ["/", "/slots", "/promotions", "/lotteryx", "/playground"]) {
    assert.equal(isProtectedPath(path), false, path);
  }
});
