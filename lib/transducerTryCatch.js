import { expectFunction } from "./expectFunction.js";
import { next } from "./next.js";
import { operator } from "./operator.js";

const catchWith = (catcher, item, accumulator) => (error) =>
  next(catcher(error, item), () => accumulator);

// An item whose transducer throws or rejects is dropped: the catcher gets the error and the item,
// and the accumulator stays as it was.
export const transducerTryCatch = /* @__PURE__ */ operator(
  (transducer, catcher) => {
    expectFunction(catcher);
    return (reducer) => {
      const tryer = transducer(reducer);
      return (accumulator, item, key, collection) => {
        try {
          const result = tryer(accumulator, item, key, collection);
          return typeof result?.then === "function"
            ? Promise.resolve(result).catch(
                catchWith(catcher, item, accumulator)
              )
            : result;
        } catch (error) {
          return catchWith(catcher, item, accumulator)(error);
        }
      };
    };
  }
);
