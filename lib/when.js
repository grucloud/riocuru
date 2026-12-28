import { chooseAsync } from "./chooseAsync.js";
import { invoke } from "./invoke.js";
import { resolve } from "./resolve.js";

export const when =
  (test, fn) =>
  (...args) => {
    const yes = invoke(test, args);
    if (typeof yes?.then === "function")
      return chooseAsync(yes, fn, args, false);
    return yes ? resolve(fn, args) : args[0];
  };
