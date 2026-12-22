export function checkKey(key) {
  if (
    key == null ||
    key === "__proto__" ||
    key === "constructor" ||
    key === "prototype"
  )
    throw new TypeError("Unsafe path");
}

export const isPlain = (value) =>
  value != null &&
  typeof value === "object" &&
  (Object.getPrototypeOf(value) === Object.prototype ||
    Object.getPrototypeOf(value) === null);
