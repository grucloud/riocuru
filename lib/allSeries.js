import { finishPool } from "./finishPool.js";
import { map } from "./map.js";
import { resolve } from "./resolve.js";

// An array runs in one loop until its first promise, then in the series pool.
export const allSeries =
  (shape) =>
  (...args) => {
    if (!Array.isArray(shape))
      return map.series((item) => resolve(item, args))(shape);
    const out = new Array(shape.length);
    for (let i = 0; i < shape.length; i++) {
      const value = resolve(shape[i], args);
      if (typeof value?.then === "function")
        return finishPool(
          shape,
          1,
          (item) => resolve(item, args),
          out,
          i,
          value
        );
      out[i] = value;
    }
    return out;
  };
