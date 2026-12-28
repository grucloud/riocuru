import { asyncIterable } from "./asyncIterable.js";
import { entries } from "./entries.js";
import { operator } from "./operator.js";
import { pending } from "./pending.js";
import { resolve } from "./resolve.js";

const absent = Symbol();

function reduceRightArray(xs, step, acc, i) {
  if (pending(acc)) return resumeRightArray(xs, step, acc, i);
  while (i >= 0) {
    acc = step(acc, xs[i], i--, xs);
    if (typeof acc?.then === "function")
      return resumeRightArray(xs, step, acc, i);
    if (i < 0) break;
    acc = step(acc, xs[i], i--, xs);
    if (typeof acc?.then === "function")
      return resumeRightArray(xs, step, acc, i);
  }
  return acc;
}

async function resumeRightArray(xs, step, acc, i) {
  acc = await acc;
  while (i >= 0) {
    acc = step(acc, xs[i], i--, xs);
    if (pending(acc)) acc = await acc;
  }
  return acc;
}

export const reduceRight = /* @__PURE__ */ operator((fn, ...rest) => (x) => {
  const start = rest.length ? resolve(rest[0], [x]) : absent;
  if (Array.isArray(x))
    return start === absent
      ? reduceRightArray(x, fn, x[x.length - 1], x.length - 2)
      : reduceRightArray(x, fn, start, x.length - 1);
  if (x == null) return start === absent ? undefined : start;
  if (asyncIterable(x))
    return (async () => {
      const acc = await start;
      const items = await Array.fromAsync(x);
      const step = (a, value, i) => fn(a, value, i, x);
      return start === absent
        ? reduceRightArray(
            items,
            step,
            items[items.length - 1],
            items.length - 2
          )
        : reduceRightArray(items, step, acc, items.length - 1);
    })();
  const pairs = entries(x);
  if (pairs.length === 0) return start === absent ? undefined : start;
  const step = (acc, [key, value]) => fn(acc, value, key, x);
  return start === absent
    ? reduceRightArray(
        pairs,
        step,
        pairs[pairs.length - 1][1],
        pairs.length - 2
      )
    : reduceRightArray(pairs, step, start, pairs.length - 1);
});
