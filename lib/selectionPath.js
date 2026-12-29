import { parts } from "./parts.js";

export const eachItem = Symbol("eachItem");

// Keep literal path segments intact, including keys containing dots.
export function selectionPath(path) {
  if (Array.isArray(path)) {
    return path.flatMap((key, index) =>
      index + 1 < path.length && typeof key === "string" && key.endsWith("[]")
        ? [key.slice(0, -2), eachItem]
        : [key]
    );
  }
  if (typeof path !== "string" || !path.includes("[]")) return parts(path);
  const keys = path
    .split(/(\[\])/)
    .flatMap((part) => (part === "[]" ? [eachItem] : parts(part)));
  // A trailing [] has no child field. Select the whole field.
  while (keys.at(-1) === eachItem) keys.pop();
  return keys;
}
