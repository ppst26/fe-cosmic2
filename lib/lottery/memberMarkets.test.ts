import test from "node:test";
import assert from "node:assert/strict";
import { LOTTERY_FEATURED_ITEMS, LOTTERY_GRID_ITEMS } from "../../app/data/lotteryHubMockData";
import { buildLotteryResultsForDate } from "../../app/data/lotteryResultsMockData";
import { snapshotMarket, marketAt, memberMarkets, memberRounds } from "./memberMarkets";

test("member market routes switch from play to results at Bangkok close", () => {
  const now = new Date("2026-12-22T05:17:00+07:00");
  const markets = Object.keys(memberMarkets);
  const cards = [...LOTTERY_FEATURED_ITEMS, ...LOTTERY_GRID_ITEMS];
  assert.equal(markets.length, 22);
  assert.deepEqual(markets.filter(slug => !cards.some(card => card.href === "/lottery/" + slug)), []);
  assert.equal(markets.filter(slug => marketAt(slug, now).seconds > 0).length, 15);
  assert.equal(marketAt("china-pm", now).href, "/lottery/china-pm/china-pm-20261222?layout=classic");
  assert.equal(marketAt("china-pm", new Date("2026-12-22T13:30:00+07:00")).href, "/lottery/results?productId=china");
  const day = buildLotteryResultsForDate("2026-12-22", now);
  const rounds = memberRounds(day.yiki, day.date, now);
  assert.deepEqual(rounds.map(row => row.rounds.length), [252,84]);
  const replay = memberRounds(day.yiki, day.date, new Date("2026-12-22T21:45:00+07:00"));
  assert.deepEqual(replay.map(item=>item.rounds.filter(r=>r.status==="done").length),[189,63]);
  assert.equal(replay[0].rounds[187].top3,"024");
  assert.ok(rounds.every(row => row.rounds.every(r => r.status === "pending" && r.top3 === null)));
});

test("snapshot includes all-day markets and overlapping closing-soon counts", () => {
  const now = new Date("2026-12-22T07:00:00+07:00");
  const markets = Object.keys(memberMarkets).map(slug => snapshotMarket(slug, now, now.getTime()));
  assert.equal(markets.filter(row=>row.seconds>0).length,5);
  assert.equal(markets.filter(row=>row.seconds>0 && row.seconds<=1800).length,2);
  assert.equal(markets.filter(row=>row.seconds===0).length,17);
  assert.equal(markets.filter(row=>row.daily).length,2);
  const late = new Date(now.getTime()+1526000);
  assert.equal(snapshotMarket("germany", late, now.getTime()).href,"/lottery/results?productId=germany");
});
