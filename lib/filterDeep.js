import { deepOperator } from "./deepOperator.js";
import { setOwn } from "./setOwn.js";

export const filterDeep = /* @__PURE__ */ deepOperator(
  (target, key, value, keep) => {
    if (keep) setOwn(target, key, value);
  }
);
