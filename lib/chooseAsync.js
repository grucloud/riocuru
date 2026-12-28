import { resolve } from "./resolve.js";

export const chooseAsync = (yes, fn, args, invert) =>
  Promise.resolve(yes).then((ok) =>
    Boolean(ok) !== invert ? resolve(fn, args) : args[0]
  );
