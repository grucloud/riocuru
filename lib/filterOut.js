import { filterOutDeep } from "./filterOutDeep.js";
import { filter } from "./filter.js";
import { filterAsync } from "./filterAsync.js";
import { not } from "./not.js";
import { operator } from "./operator.js";

const filterOutEach = /* @__PURE__ */ operator((fn) => (xs) => {
  if (!Array.isArray(xs)) return filter(not(fn))(xs);
  const out = [];
  for (let i = 0; i < xs.length; i++) {
    const value = xs[i];
    const reject = fn(value, i, xs);
    if (typeof reject?.then === "function")
      return filterAsync(xs, fn, i, reject, out, true);
    if (!reject && i in xs) out.push(value);
  }
  return out;
});

export const filterOut = /* @__PURE__ */ Object.assign(filterOutEach, {
  deep: filterOutDeep,
});
