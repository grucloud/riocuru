import { asyncIterable } from "./asyncIterable.js";
import { iterable } from "./iterable.js";
import { map } from "./map.js";
import { parallel } from "./parallel.js";
import { resolve } from "./resolve.js";

// Keep the synchronous path to one pass over the shape.
export const allOf = (shape) => {
  if (Array.isArray(shape))
    return (...args) => parallel(shape, (item) => resolve(item, args));
  if (iterable(shape) || asyncIterable(shape))
    return (...args) => map((item) => resolve(item, args))(shape);
  return (...args) => {
    const out = {};
    const keys = Object.keys(shape);
    let hasPromise = false;
    try {
      for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        const value = resolve(shape[key], args);
        if (key === "__proto__")
          Object.defineProperty(out, key, {
            value,
            enumerable: true,
            writable: true,
            configurable: true,
          });
        else out[key] = value;
        hasPromise ||= typeof value?.then === "function";
      }
    } catch (error) {
      Promise.allSettled(Object.values(out));
      throw error;
    }
    if (!hasPromise) return out;
    return Promise.all(Object.values(out)).then((values) => {
      for (let i = 0; i < keys.length; i++) out[keys[i]] = values[i];
      return out;
    });
  };
};
