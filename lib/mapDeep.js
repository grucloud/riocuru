import { deepOperator } from "./deepOperator.js";
import { setOwn } from "./setOwn.js";

export const mapDeep = /* @__PURE__ */ deepOperator((target, key, _, result) =>
  setOwn(target, key, result)
);
