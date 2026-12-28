import { entries } from "./entries.js";
import { next } from "./next.js";
import { operator } from "./operator.js";
import { parallel } from "./parallel.js";
import { rebuild } from "./rebuild.js";

export const mapEntries = /* @__PURE__ */ operator(
  (fn) => (x) => next(parallel(entries(x), fn), (rows) => rebuild(x, rows))
);
