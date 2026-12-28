import { invoke } from "./invoke.js";
import { pending } from "./pending.js";

export const tapEffect =
  (effect) =>
  (...args) => {
    const result = invoke(effect, args);
    const value = args[0];
    return pending(result) ? Promise.resolve(result).then(() => value) : value;
  };
