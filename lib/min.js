import { reduce } from "./reduce.js";

const minOf = /* @__PURE__ */ reduce(
  (best, value) => Math.min(best, value),
  Infinity
);

export const min = (items) => {
  if (!Array.isArray(items)) return minOf(items);
  let best = Infinity;
  for (let i = 0; i < items.length; i++) best = Math.min(best, items[i]);
  return best;
};
