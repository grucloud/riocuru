import { pending } from "./pending.js";
import { resolve } from "./resolve.js";

// A function on either side receives the input: eq(get("a"), get("b")) compares two fields.
// A single operand is the left one: lt(10) is x => 10 < x.
export const compare =
  (op) =>
  (...operands) => {
    const [left, right] = operands;
    return (...args) => {
      const a = resolve(left, args);
      const b = operands.length === 1 ? args[0] : resolve(right, args);
      return pending(a) || pending(b)
        ? Promise.all([a, b]).then(([x, y]) => op(x, y))
        : op(a, b);
    };
  };
