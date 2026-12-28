import { pending } from "./pending.js";
import { resolve } from "./resolve.js";

// The tests are arguments, like the stages of pipe: and(f, g), not and([f, g]).
export const logic =
  (stop) =>
  (...tests) => {
    if (tests.length === 1 && Array.isArray(tests[0]))
      throw new TypeError("Expected variadic tests");
    // Only capture the loop position when a predicate actually suspends.
    function resume(result, args, i) {
      return Promise.resolve(result).then((value) =>
        Boolean(value) === stop ? stop : check(args, i)
      );
    }

    function check(args, i) {
      for (; i < tests.length; i++) {
        const result = resolve(tests[i], args);
        if (pending(result)) return resume(result, args, i + 1);
        if (Boolean(result) === stop) return stop;
      }
      return !stop;
    }
    return function (input) {
      if (arguments.length !== 1) return check(arguments, 0);
      for (let i = 0; i < tests.length; i++) {
        const test = tests[i];
        const result = typeof test === "function" ? test(input) : test;
        if (typeof result?.then === "function")
          return resume(result, [input], i + 1);
        if (Boolean(result) === stop) return stop;
      }
      return !stop;
    };
  };
