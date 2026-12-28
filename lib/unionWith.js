import { next } from "./next.js";
import { reduce } from "./reduce.js";
import { some } from "./some.js";

export const unionWith = (compare) => (arrays) =>
  reduce(
    (out, item) =>
      next(some((other) => compare(item, other))(out), (exists) => {
        if (!exists) out.push(item);
        return out;
      }),
    []
  )(arrays.flat());
