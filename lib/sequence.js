import { isFunction } from "./isFunction.js";
import { isIterator, isLazy, markLazy, syncIterator } from "./lazy.js";

const validateCount = (count) => {
  if (!Number.isSafeInteger(count) || count < 0)
    throw new RangeError("Expected a non-negative integer");
};

// An iterator is read on demand, but only a lazy one gives a lazy one: the stages after an
// ordinary iterator stay eager, and can be asynchronous.
const sequence = (fromIterator, fromSliceable) => (count) => {
  validateCount(count);
  return (source) => {
    if (isIterator(source)) {
      const result = fromIterator(syncIterator(source), count);
      return isLazy(source) ? markLazy(result) : result;
    }
    if (!isFunction(source?.slice))
      throw new TypeError(
        "Expected an array, a string, a typed array or a synchronous iterator"
      );
    return fromSliceable(source, count);
  };
};

export const take = /* @__PURE__ */ sequence(
  (iterator, count) => iterator.take(count),
  (source, count) => source.slice(0, count)
);

export const drop = /* @__PURE__ */ sequence(
  (iterator, count) => iterator.drop(count),
  (source, count) => source.slice(count)
);
