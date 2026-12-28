export function checkKey(key) {
  if (
    key == null ||
    key === "__proto__" ||
    key === "constructor" ||
    key === "prototype"
  )
    throw new TypeError("Unsafe path");
}
