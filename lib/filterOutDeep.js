import { deepOperator } from "./deepOperator.js";
import { setOwn } from "./setOwn.js";

export const filterOutDeep = /* @__PURE__ */ deepOperator(
  (target, key, value, reject) => {
    if (!reject) setOwn(target, key, value);
  }
);
