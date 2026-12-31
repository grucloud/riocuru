import { isPlainObject } from "./isPlainObject.js";

const fill = (out, defaults, key) => {
  const current = out[key];
  if (current == null) out[key] = defaults[key];
  else if (Object.hasOwn(out, key)) {
    if (typeof current === "object") out[key] = merge(current, defaults[key]);
  }
  // Only inherited, as toString: the value is missing. Assigning __proto__ would change the prototype,
  // and defining every key is slow.
  else
    Object.defineProperty(out, key, {
      value: defaults[key],
      enumerable: true,
      configurable: true,
      writable: true,
    });
};

// Only two arrays or two plain objects merge: a function, a class instance or a date is kept as it is.
const merge = (value, defaults) => {
  if (value == null) return defaults;
  if (
    !(Array.isArray(value) && Array.isArray(defaults)) &&
    !(isPlainObject(value) && isPlainObject(defaults))
  )
    return value;
  const out = Array.isArray(value) ? value.slice() : { ...value };
  for (const key of Object.keys(defaults)) fill(out, defaults, key);
  return out;
};

export const defaultsDeep = (defaults) => (value) => merge(value, defaults);
