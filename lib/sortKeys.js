import { expectFunction } from "./expectFunction.js";
import { identity } from "./identity.js";
import { isPlainObject } from "./isPlainObject.js";
import { alphabetical, sortedCopy } from "./sortedCopy.js";
import { sortKeysDeep } from "./sortKeysDeep.js";

const sortWith = (compare) => {
  expectFunction(compare);
  return (input) =>
    isPlainObject(input) ? sortedCopy(input, compare, identity) : input;
};

const sortObject = /* @__PURE__ */ sortWith(alphabetical);

export const sortKeys = /* @__PURE__ */ Object.assign(sortObject, {
  with: sortWith,
  deep: sortKeysDeep,
});
