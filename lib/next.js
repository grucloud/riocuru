import { pending } from "./pending.js";

export const next = (value, fn) =>
  pending(value) ? Promise.resolve(value).then(fn) : fn(value);
