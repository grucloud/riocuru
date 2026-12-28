import { all } from "./all.js";
import { isFunction } from "./isFunction.js";
import { next } from "./next.js";

export const assign = (shape) => {
  const construct = all(shape);
  return (x) => {
    const keys = Object.keys(shape);
    if (keys.length === 1) {
      const key = keys[0];
      const value = shape[key];
      return next(isFunction(value) ? value(x) : value, (field) => ({
        ...x,
        [key]: field,
      }));
    }
    return next(construct(x), (fields) => ({ ...x, ...fields }));
  };
};
