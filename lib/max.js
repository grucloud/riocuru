import { reduce } from "./reduce.js";

const maxOf = /* @__PURE__ */ reduce(
  (best, value) => Math.max(best, value),
  -Infinity
);

export const max = (items) => {
  if (!Array.isArray(items)) return maxOf(items);
  let best = -Infinity;
  for (let i = 0; i < items.length; i++) best = Math.max(best, items[i]);
  return best;
};
