export const endsWith = (suffix, endPosition) => (value) =>
  value.endsWith(suffix, endPosition);
export const match = (pattern) => (value) => value.match(pattern);
// An array, unlike the iterator of String.prototype.matchAll
export const matchAll = (pattern) => (value) => [...value.matchAll(pattern)];
export const replace = (pattern, replacement) => (value) =>
  value.replace(pattern, replacement);
export const replaceAll = (pattern, replacement) => (value) =>
  value.replaceAll(pattern, replacement);
export const split = (separator, limit) => (value) =>
  value.split(separator, limit);
export const startsWith = (prefix, position) => (value) =>
  value.startsWith(prefix, position);
export const toLowerCase = (value) => value.toLowerCase();
export const toUpperCase = (value) => value.toUpperCase();
export const trim = (value) => value.trim();
