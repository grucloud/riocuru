import { chooseAsync } from "./chooseAsync.js";
import { invoke } from "./invoke.js";
import { resolve } from "./resolve.js";

export const unless =
  (test, fn) =>
  (...args) => {
    const yes = invoke(test, args);
    if (typeof yes?.then === "function")
      return chooseAsync(yes, fn, args, true);
    return yes ? args[0] : resolve(fn, args);
  };
