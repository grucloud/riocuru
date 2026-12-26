import { fold, next, operator, pending, resolve } from "./core.js";

const absent = Symbol();

// Only enter the async loop once, at the first pending accumulator.
function reduceArray(xs, step, acc, i) {
  if (pending(acc)) return resumeArray(xs, step, acc, i);
  // Process two items per turn, checking for suspension after each step.
  while (i < xs.length) {
    acc = step(acc, xs[i], i++, xs);
    if (typeof acc?.then === "function") return resumeArray(xs, step, acc, i);
    if (i >= xs.length) break;
    acc = step(acc, xs[i], i++, xs);
    if (typeof acc?.then === "function") return resumeArray(xs, step, acc, i);
  }
  return acc;
}

async function resumeArray(xs, step, acc, i) {
  acc = await acc;
  while (i < xs.length) {
    acc = step(acc, xs[i], i++, xs);
    if (pending(acc)) acc = await acc;
  }
  return acc;
}

export const reduce = /* @__PURE__ */ operator(
  (fn, initial = absent) =>
    (x) => {
      const start = resolve(initial, [x]);
      if (Array.isArray(x))
        return start === absent
          ? reduceArray(x, fn, x[0], 1)
          : reduceArray(x, fn, start, 0);
      if (x == null) return start === absent ? undefined : start;
      return next(
        fold(
          x,
          start,
          (acc, value, key) =>
            acc === absent ? value : fn(acc, value, key, x),
          () => false
        ),
        (result) => (result === absent ? undefined : result)
      );
    }
);
