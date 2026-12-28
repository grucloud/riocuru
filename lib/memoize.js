import { expectFunction } from "./expectFunction.js";
import { identity } from "./identity.js";
import { pending } from "./pending.js";

export const memoize = ({ resolver = identity } = {}) => {
  expectFunction(resolver);
  return (fn) => {
    expectFunction(fn);
    const cache = new Map();
    const memoized = function (...args) {
      const key = resolver.apply(this, args);
      if (cache.has(key)) return cache.get(key);

      let value = fn.apply(this, args);
      if (pending(value)) {
        value = Promise.resolve(value);
        value.catch(() => {
          // A retry after delete or clear may already own this key.
          if (cache.get(key) === value) cache.delete(key);
        });
      }
      cache.set(key, value);
      return value;
    };
    return Object.defineProperty(memoized, "cache", { value: cache });
  };
};
