import { next } from "./next.js";
import { operator } from "./operator.js";
import { reduce } from "./reduce.js";

const absent = Symbol();

// reduce which keeps each accumulator: one result for each item.
export const scan = /* @__PURE__ */ operator((fn, ...rest) => (x) => {
  if (x == null) return x;
  const out = [];
  const keep = (acc) => {
    out.push(acc);
    return acc;
  };
  const step = (acc, value, key, source) =>
    next(acc === absent ? value : fn(acc, value, key, source), keep);
  return next(reduce(step, rest.length ? rest[0] : absent)(x), () => out);
});
