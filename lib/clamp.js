export const clamp = (lower, upper) => (value) =>
  Math.min(upper, Math.max(lower, value));
