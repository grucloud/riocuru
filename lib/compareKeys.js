const missing = (key) => key == null || Number.isNaN(key);

export function compareKeys(left, right) {
  if (missing(left)) return missing(right) ? 0 : 1;
  if (missing(right)) return -1;
  if (left < right) return -1;
  if (left > right) return 1;
  return 0;
}

// Called only when both keys are numbers. Equal infinities also subtract to NaN.
export function compareNumbers(left, right) {
  const difference = left - right;
  return Number.isNaN(difference)
    ? Number.isNaN(left) - Number.isNaN(right)
    : difference;
}
