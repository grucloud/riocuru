import { valuesDeep } from "./valuesDeep.js";
import { isFunction } from "./isFunction.js";

const valuesEach = (value) =>
  isFunction(value?.values) ? [...value.values()] : Object.values(value ?? {});

export const values = /* @__PURE__ */ Object.assign(valuesEach, {
  deep: valuesDeep,
});
