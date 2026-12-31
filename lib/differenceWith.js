import { filterOut } from "./filterOut.js";
import { rejectIterator } from "./lazy.js";
import { some } from "./some.js";

// The exclusions are read again for each item, whereas an iterator can only be read once
export const differenceWith = (compare, universe) => (excluded) => {
  rejectIterator(excluded, "differenceWith");
  return filterOut((item) => some((other) => compare(item, other))(excluded))(
    universe
  );
};
