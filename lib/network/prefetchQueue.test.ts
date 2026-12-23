import assert from "node:assert/strict";
import test from "node:test";
import { createPrefetchQueue } from "./prefetchQueue";

test("prefetch limits concurrency, deduplicates a key and continues after errors", async () => {
  const queue = createPrefetchQueue(2);
  let active = 0, peak = 0, calls = 0;
  const task = async () => {
    calls++;
    peak = Math.max(peak, ++active);
    await new Promise(resolve => setTimeout(resolve, 5));
    active--;
  };
  const first = queue("same", task);
  assert.equal(queue("same", task), first);
  const rest = Array.from({ length: 8 }, (_, i) => queue(String(i), task));
  const failure = queue("failure", async () => { throw new Error("offline"); });
  await assert.rejects(failure, /offline/);
  await Promise.all([first, ...rest, queue("after-error", task)]);
  assert.equal(calls, 10);
  assert.equal(peak, 2);
  assert.equal(active, 0);
});
