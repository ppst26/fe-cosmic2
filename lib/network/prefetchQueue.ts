/** Limit speculative requests; foreground useApi reads do not go through this queue. */
export function createPrefetchQueue(limit = 2) {
  if (!Number.isInteger(limit) || limit < 1) throw new Error("Invalid prefetch concurrency");
  let active = 0;
  const waiting: (() => void)[] = [];
  const pending = new Map<string, Promise<void>>();
  return (key: string, task: () => Promise<void>): Promise<void> => {
    const existing = pending.get(key);
    if (existing) return existing;
    const promise = new Promise<void>((resolve, reject) => {
      const start = () => {
        active++;
        Promise.resolve().then(task).then(resolve, reject).finally(() => {
          pending.delete(key);
          active--;
          waiting.shift()?.();
        });
      };
      if (active < limit) start();
      else waiting.push(start);
    });
    pending.set(key, promise);
    return promise;
  };
}
