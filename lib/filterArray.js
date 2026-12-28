import { filterAsync } from "./filterAsync.js";

// Inline thenable checks in both array loops so V8 can specialize each call site.
// Keep synchronous matches directly. Only the async suffix needs a decision buffer.
export function filterArray(xs, test) {
  const out = [];
  for (let i = 0; i < xs.length; i++) {
    const item = xs[i];
    const keep = test(item, i, xs);
    if (!keep) continue;
    if (typeof keep.then === "function")
      return filterAsync(xs, test, i, keep, out);
    if (i in xs) out.push(item);
  }
  return out;
}
