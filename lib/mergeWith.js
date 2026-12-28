import { checkKey } from "./checkKey.js";
import { expectFunction } from "./expectFunction.js";
import { isPlainObject } from "./isPlainObject.js";
import { pipe } from "./pipe.js";
import { reduce } from "./reduce.js";

const copy = (value) => (Array.isArray(value) ? value.slice() : { ...value });

const branch = (current, incoming) => {
  if (Array.isArray(current)) return current.slice();
  if (Array.isArray(incoming)) return [];
  return isPlainObject(current) ? { ...current } : {};
};

// Only active ancestors are tracked. Sibling fields may merge the same source
// into different targets, and each must retain its own existing fields.
const mergeInto = (out, source, customizer, stack) => {
  if (source == null) return out;
  stack.set(source, out);
  const mergeKey = (target, key) => {
    checkKey(key);
    const current = Object.hasOwn(target, key) ? target[key] : undefined;
    const incoming = source[key];
    return pipe(
      () => customizer(current, incoming, key, target, source, stack),
      (value) => {
        if (value !== undefined) return value;
        if (incoming === undefined) return current;
        if (stack.has(incoming)) return stack.get(incoming);
        if (!Array.isArray(incoming) && !isPlainObject(incoming))
          return incoming;
        return mergeInto(
          branch(current, incoming),
          incoming,
          customizer,
          stack
        );
      },
      (value) => {
        target[key] = value;
        return target;
      }
    )();
  };
  return pipe(Object.keys(source), reduce(mergeKey, out), (result) => {
    stack.delete(source);
    return result;
  });
};

export const mergeWith = ({ customizer }) => {
  expectFunction(customizer);
  return ([target, ...sources]) =>
    pipe(
      sources,
      reduce(
        (out, source) => mergeInto(out, source, customizer, new Map()),
        copy(target)
      )
    );
};
