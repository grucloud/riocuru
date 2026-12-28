import { filterOut } from "./filterOut.js";
import { some } from "./some.js";

export const differenceWith = (compare, universe) => (excluded) =>
  filterOut((item) => some((other) => compare(item, other))(excluded))(
    universe
  );
