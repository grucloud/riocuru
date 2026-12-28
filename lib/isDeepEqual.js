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
