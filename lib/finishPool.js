export async function finishPool(items, limit, fn, out, i, first) {
  let cursor = i + 1;
  async function worker(start) {
    if (start === 0) out[i] = await first;
    while (cursor < items.length) {
      const j = cursor++;
      const value = fn(items[j], j, items);
      out[j] = typeof value?.then === "function" ? await value : value;
    }
  }
  if (limit === 1) await worker(0);
  else
    await Promise.all(
      Array.from(
        { length: Math.max(1, Math.min(limit, items.length - i)) },
        (_, k) => worker(k)
      )
    );
  out.length = cursor;
  return out;
}
