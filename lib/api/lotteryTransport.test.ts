import assert from "node:assert/strict";
import test from "node:test";

test("real backend mode uses HTTP for every lottery reader and never substitutes fixtures on failure", async (t) => {
  const previous = process.env.NEXT_PUBLIC_API_BASE_URL;
  process.env.NEXT_PUBLIC_API_BASE_URL = "https://backend.example.test";
  t.after(() => {
    if (previous === undefined) delete process.env.NEXT_PUBLIC_API_BASE_URL;
    else process.env.NEXT_PUBLIC_API_BASE_URL = previous;
  });
  const api = await import("./lotteryContent");
  const calls: { url: string; init?: RequestInit }[] = [];
  const fetchMock = t.mock.method(globalThis, "fetch", async (url: string, init?: RequestInit) => {
    calls.push({ url, init });
    return Response.json({ source: "backend" });
  });
  await api.fetchLotteryCatalog();
  await api.fetchLotteryHub();
  await api.fetchLotteryMarkets();
  await api.fetchYikiBoard();
  await api.fetchThaiLottoBoard();
  await api.fetchLotteryResults("2026-12-21");
  await api.fetchLotteryPlayRounds("yiki-5", new Date("2026-12-21T00:00:00Z"));
  await api.fetchLotteryRules("yiki-5");
  assert.equal(calls.length, 8);
  assert.ok(calls.every(({ url, init }) => url.startsWith("https://backend.example.test/api/lottery/") && init?.credentials === "include"));
  assert.equal(new URL(calls[5].url).searchParams.get("date"), "2026-12-21");
  assert.equal(new URL(calls[6].url).searchParams.get("from"), "2026-12-21T00:00:00.000Z");
  fetchMock.mock.mockImplementation(async () => Response.json({ error: "backend unavailable" }, { status: 503 }));
  const failed = await api.fetchLotteryCatalog();
  assert.ok(!failed.ok && failed.error.status === 503);
  const { GET } = await import("@/app/api/lottery/[...path]/route");
  const disabled = await GET(new Request("http://localhost/api/lottery/catalog"), { params: Promise.resolve({ path: ["catalog"] }) });
  assert.equal(disabled.status, 404);
});
