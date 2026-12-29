import { expectFunction } from "./expectFunction.js";
import { isPlainObject } from "./isPlainObject.js";
import { alphabetical, sortedCopy } from "./sortedCopy.js";

export const sortKeysDeep = ({ exclude = [], compare = alphabetical } = {}) => {
  expectFunction(compare);
  const excluded = new Set(exclude);
  return (input) => {
    const copies = new WeakMap();
    const visit = (value, key) => {
      if (excluded.has(key) || !(Array.isArray(value) || isPlainObject(value)))
        return value;
      return copies.get(value) ?? sortedCopy(value, compare, visit, copies);
    };
    return visit(input);
  };
};
