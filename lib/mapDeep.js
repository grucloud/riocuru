import { deepOperator } from "./deepOperator.js";

export const mapDeep = /* @__PURE__ */ deepOperator((target, key, value) => {
  target[key] = value;
});
