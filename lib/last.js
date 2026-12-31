import { rejectIterator } from "./lazy.js";

export const last = (value) =>
  rejectIterator(value, "last")?.[value.length - 1];
