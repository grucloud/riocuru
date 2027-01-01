import { asyncIterable } from "./asyncIterable.js";
import { entries } from "./entries.js";
import { next } from "./next.js";
import { pending } from "./pending.js";

// Scan arrays directly. For other collections retain the original keys and
// source while visiting a finite snapshot in reverse order.
export const searchLast = (test, hit, miss) => (source) => {
  if (source == null) return miss;
  if (Array.isArray(source)) return scan(source, test, hit, miss);
  if (asyncIterable(source))
    return next(Array.fromAsync(source), (items) =>
      scan(items, (value, index) => test(value, index, source), hit, miss)
    );
  return scan(
    entries(source),
    ([key, value]) => test(value, key, source),
    ([key, value]) => hit(value, key),
    miss
  );
};

function scan(items, test, hit, miss) {
  function resume(index) {
    for (let i = index; i >= 0; i--) {
      const value = items[i];
      const match = test(value, i, items);
      if (pending(match))
        return Promise.resolve(match).then((yes) =>
          yes ? hit(value, i) : resume(i - 1)
        );
      if (match) return hit(value, i);
    }
    return miss;
  }
  return resume(items.length - 1);
}
