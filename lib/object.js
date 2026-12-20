import { isFunction, resolve } from "./core.js";

const parts = (path) =>
  typeof path === "symbol"
    ? [path]
    : Array.isArray(path)
    ? path
    : String(path)
        .split(/[.[\]]+/)
        .filter(Boolean);
const read = (value, key) =>
  value instanceof Map ? value.get(key) : value?.[key];
// The fallback replaces undefined and null, like ??. Without a fallback, a null is returned as is.
export const get = (path, fallback) => {
  const keys = parts(path);
  return (value) => {
    let result = value;
    for (let i = 0; i < keys.length; i++) result = read(result, keys[i]);
    return result === undefined || (result === null && fallback !== undefined)
      ? resolve(fallback, [value])
      : result;
  };
};
const remove = Symbol();
function checkKey(key) {
  if (
    key == null ||
    key === "__proto__" ||
    key === "constructor" ||
    key === "prototype"
  )
    throw new TypeError("Unsafe path");
}
function update(source, keys, value, i = 0) {
  const key = keys[i];
  checkKey(key);
  const out = Array.isArray(source) ? source.slice() : { ...source };
  if (i + 1 < keys.length) {
    if (value !== remove || Object.hasOwn(out, key))
      out[key] = update(out[key], keys, value, i + 1);
  } else if (value === remove) delete out[key];
  else out[key] = value;
  return out;
}
export const set = (path, value) => {
  const keys = parts(path);
  return (source) => {
    const result = resolve(value, [source]);
    return typeof result?.then === "function"
      ? Promise.resolve(result).then((v) => update(source, keys, v))
      : update(source, keys, result);
  };
};
export const pick = (...paths) => {
  const selected = paths.flat().map(parts);
  return (source) => {
    let out = {};
    for (const path of selected) {
      const value = path.reduce(read, source);
      if (value === undefined) continue;
      if (path.length === 1) {
        checkKey(path[0]);
        out[path[0]] = value;
      } else out = update(out, path, value);
    }
    return out;
  };
};
export const omit = (...paths) => {
  const selected = paths.flat().map(parts);
  return (source) =>
    selected.reduce((out, path) => update(out, path, remove), source);
};
const isPlain = (value) =>
  value?.constructor === Object ||
  (typeof value === "object" && Object.getPrototypeOf(value) === null);
// Only two arrays or two plain objects merge: a function, a class instance or a date is kept as it is.
function merge(value, defaults) {
  if (value == null) return defaults;
  if (
    !(Array.isArray(value) && Array.isArray(defaults)) &&
    !(isPlain(value) && isPlain(defaults))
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
export const keys = (value) =>
  isFunction(value?.keys) ? [...value.keys()] : Object.keys(value ?? {});
export const values = (value) =>
  isFunction(value?.values) ? [...value.values()] : Object.values(value ?? {});
export const has = (key) => (value) =>
  isFunction(value?.has) ? value.has(key) : Object.hasOwn(value ?? {}, key);
export const includes = (item) => (value) =>
  isFunction(value?.includes)
    ? value.includes(item)
    : values(value).includes(item);
export const isIn = (value) => (item) => includes(item)(value);
export const size = (value) =>
  value == null
    ? 0
    : typeof value === "string" ||
      Array.isArray(value) ||
      ArrayBuffer.isView(value)
    ? value.length
    : value instanceof Set || value instanceof Map
    ? value.size
    : Object.keys(value).length;
// Whether a value has no elements: null, undefined, an empty string, array, Map, Set or plain object. A value that
// is not a collection, such as a number, a boolean or a date, is not empty.
export const isEmpty = (value) =>
  value == null
    ? true
    : typeof value === "string" || typeof value.length === "number"
    ? value.length === 0
    : typeof value.size === "number"
    ? value.size === 0
    : value.constructor === Object || Object.getPrototypeOf(value) === null
    ? Object.keys(value).length === 0
    : false;
export const first = (value) => value?.[0];
export const last = (value) => value?.[value.length - 1];
// An array gets the item, any other value is joined as text, like a template literal.
export const append = (tail) => (value) =>
  Array.isArray(value) ? value.concat(tail) : `${value}${tail}`;
export const prepend = (head) => (value) =>
  Array.isArray(value) ? [].concat(head, value) : `${head}${value}`;
export const uniq = (value) => [...new Set(value)];
function equal(a, b) {
  if (a === b || (Number.isNaN(a) && Number.isNaN(b))) return true;
  if (
    !a ||
    !b ||
    typeof a !== "object" ||
    typeof b !== "object" ||
    Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)
  )
    return false;
  if (Array.isArray(a) && a.length !== b.length) return false;
  if (a instanceof Date) return +a === +b;
  if (a instanceof Map || a instanceof Set) return equal([...a], [...b]);
  const names = Object.keys(a);
  return (
    names.length === Object.keys(b).length &&
    names.every((key) => Object.hasOwn(b, key) && equal(a[key], b[key]))
  );
}
export const isDeepEqual = (left) => (right) => equal(left, right);
