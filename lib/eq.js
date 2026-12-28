import { compare } from "./compare.js";

// Two dates are equal when their times are, as gte and lte already compare them.
export const eq = /* @__PURE__ */ compare(
  (a, b) =>
    a === b ||
    (a instanceof Date && b instanceof Date && a.getTime() === b.getTime())
);
