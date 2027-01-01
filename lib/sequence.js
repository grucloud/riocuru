import { asyncIterable } from "./asyncIterable.js";
import { isFunction } from "./isFunction.js";
import { isIterator, syncIterator } from "./lazy.js";
import { stagesOf } from "./stages.js";

export const validateCount = (count) => {
  if (!Number.isSafeInteger(count) || count < 0)
    throw new RangeError("Expected a non-negative integer");
};

// An iterator is read on demand, but only a lazy one gives a lazy one: the stages after an
// ordinary iterator stay eager, and can be asynchronous.
const sequence = (name, fromSliceable) => (count) => {
  validateCount(count);
  return (source) => {
    const lazyStages = stagesOf(source);
    if (lazyStages) return lazyStages[name](count, source);
    if (isIterator(source)) return syncIterator(source)[name](count);
    if (asyncIterable(source))
      throw new TypeError(
        `${name} cannot read an async iterable: use lazyAsync first`
      );
    if (!isFunction(source?.slice))
      throw new TypeError(
        "Expected an array, a string, a typed array or a synchronous iterator"
      );
    return fromSliceable(source, count);
  };
};

export const take = /* @__PURE__ */ sequence("take", (source, count) =>
  source.slice(0, count)
);

export const drop = /* @__PURE__ */ sequence("drop", (source, count) =>
  source.slice(count)
);
