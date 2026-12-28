import { isPlainObject } from "./isPlainObject.js";

// Only two arrays or two plain objects merge: a function, a class instance or a date is kept as it is.
function merge(value, defaults) {
  if (value == null) return defaults;
  if (
    !(Array.isArray(value) && Array.isArray(defaults)) &&
    !(isPlainObject(value) && isPlainObject(defaults))
  )
    return value;
  const out = Array.isArray(value) ? value.slice() : { ...value };
  for (const key of Object.keys(defaults))
    Object.defineProperty(out, key, {
      value: merge(out[key], defaults[key]),
      enumerable: true,
      configurable: true,
      writable: true,
    });
  return out;
}

export const defaultsDeep = (defaults) => (value) => merge(value, defaults);
