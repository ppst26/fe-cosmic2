import assert from "node:assert/strict";
import test from "node:test";
import { GET } from "@/app/api/lottery/[...path]/route";
import { LOTTERY_CATALOG_ENTRIES } from "@/app/data/lotteryCatalogMockData";

const request = (path: string, query = "") => GET(
  new Request(`http://localhost/api/lottery/${path}${query}`),
  { params: Promise.resolve({ path: path.split("/") }) },
);

test("public HTTP mocks return JSON for every screen and market", async () => {
  const paths = ["catalog", "hub", "markets", "yiki/board", "thai/board",
    ...LOTTERY_CATALOG_ENTRIES.flatMap(({ slug }) => [`markets/${slug}/rounds`, `markets/${slug}/rules`])];
  for (const path of paths) {
    const response = await request(path);
    assert.equal(response.status, 200, path);
    assert.equal(response.headers.get("Cache-Control"), "no-store");
    assert.equal(response.headers.get("X-Lottery-Data-Source"), "mock");
    assert.ok(await response.json(), path);
  }
  const result = await request("results", "?date=2026-12-21");
  assert.equal(result.status, 200);
  assert.ok(await result.json());
});

test("invalid dates, unknown markets and unknown endpoints return actionable errors", async () => {
  for (const [path, query, status] of [
    ["results", "", 400], ["results", "?date=2026-02-30", 400],
    ["markets/yiki-5/rounds", "?from=broken", 400],
    ["markets/yiki-5/rounds", "?from=", 400],
    ["markets/unknown/rules", "", 404], ["markets/unknown/rounds", "", 404],
    ["unknown", "", 404],
  ] as const) {
    const response = await request(path, query);
    assert.equal(response.status, status);
    assert.equal(typeof (await response.json()).error, "string");
  }
});

test("rounds preserve a supplied time and match the betting contract", async () => {
  const query = "?from=2026-12-21T00%3A00%3A00.000Z";
  const first = await (await request("markets/yiki-5/rounds", query)).json();
  const second = await (await request("markets/yiki-5/rounds", query)).json();
  assert.deepEqual(first, second);
  assert.ok(first.length > 0);
  const { rules } = await (await request("markets/yiki-5/rules")).json();
  assert.ok(rules.rows.length > 0);
  assert.ok(rules.rows.every((row: { payoutRate: number }) => row.payoutRate > 0));
});
