const missing = (key) => key == null || Number.isNaN(key);

export function compareKeys(left, right) {
  if (missing(left)) return missing(right) ? 0 : 1;
  if (missing(right)) return -1;
  if (left < right) return -1;
  if (left > right) return 1;
  return 0;
}
