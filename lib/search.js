import { fold } from "./fold.js";
import { next } from "./next.js";

const absent = Symbol();

export const search = (predicate, hit, miss) => (x) =>
  Array.isArray(x)
    ? searchArray(x, predicate, hit, miss)
    : x == null
    ? miss
    : next(
        fold(
          x,
          absent,
          (_, v, k) =>
            next(predicate(v, k, x), (yes) => (yes ? [hit(v, k)] : absent)),
          (value) => value !== absent
        ),
        (result) => (result === absent ? miss : result[0])
      );

function searchArray(xs, test, hit, miss) {
  for (let i = 0; i < xs.length; i++) {
    const value = xs[i];
    const yes = test(value, i, xs);
    if (typeof yes?.then === "function")
      return resumeSearch(xs, test, hit, miss, i, value, yes);
    if (yes) return hit(value, i);
  }
  return miss;
}

async function resumeSearch(xs, test, hit, miss, i, value, yes) {
  if (await yes) return hit(value, i);
  while (++i < xs.length) {
    value = xs[i];
    if (await test(value, i, xs)) return hit(value, i);
  }
  return miss;
}
