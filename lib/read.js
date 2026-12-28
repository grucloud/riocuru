export const read = (value, key) =>
  value instanceof Map ? value.get(key) : value?.[key];
