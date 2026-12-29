import { deepOperator } from "./deepOperator.js";

export const filterDeep = /* @__PURE__ */ deepOperator((target, key, keep) => {
  if (!keep) delete target[key];
});
