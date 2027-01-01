import { expectFunction } from "./expectFunction.js";
import { next } from "./next.js";
import { pending } from "./pending.js";
import { reduce } from "./reduce.js";

async function resumeCount(items, test, total, matched, i) {
  if (await matched) total++;
  while (i < items.length) {
    const result = test(items[i], i++, items);
    if (pending(result) ? await result : result) total++;
  }
  return total;
}

// Only enter the async loop at the first pending result
const countArray = (items, test) => {
  let total = 0;
  let i = 0;
  while (i < items.length) {
    const matched = test(items[i], i++, items);
    if (typeof matched?.then === "function")
      return resumeCount(items, test, total, matched, i);
    if (matched) total++;
  }
  return total;
};

export const count = (test) => {
  expectFunction(test);
  const countEach = reduce(
    (total, value, key, source) =>
      next(test(value, key, source), (matched) =>
        matched ? total + 1 : total
      ),
    0
  );
  return (items) =>
    Array.isArray(items) ? countArray(items, test) : countEach(items);
};
