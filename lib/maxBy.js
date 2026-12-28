import { next } from "./next.js";
import { reduce } from "./reduce.js";
import { selector } from "./selector.js";

export const maxBy = (by) => (x) =>
  next(
    reduce(
      (best, item) =>
        next(selector(by)(item), (key) =>
          !best || key > best.key ? { key, item } : best
        ),
      null
    )(x),
    (best) => best?.item
  );
