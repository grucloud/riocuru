import { filterOut } from "./filterOut.js";
import { findMatch } from "./findMatch.js";
import { rejectIterator } from "./lazy.js";
import { next } from "./next.js";
import { some } from "./some.js";

const found = (index) => index >= 0;

// The exclusions are read again for each item, whereas an iterator can only be read once
export const differenceWith = (compare, universe) => (excluded) => {
  rejectIterator(excluded, "differenceWith");
  return filterOut(
    Array.isArray(excluded)
      ? (item) => next(findMatch(compare, excluded, item), found)
      : (item) => some((other) => compare(item, other))(excluded)
  )(universe);
};
