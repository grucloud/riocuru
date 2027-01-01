import { reduce } from "./reduce.js";

const add = (total, value) => total + value;
const totalOf = /* @__PURE__ */ reduce(add, 0);

export const sum = (items) =>
  Array.isArray(items) ? items.reduce(add, 0) : totalOf(items);
