import { expectFunction } from "./expectFunction.js";
import { next } from "./next.js";
import { operator } from "./operator.js";
import { pending } from "./pending.js";

const catchWith = (catcher, item, accumulator) => (error) =>
  next(catcher(error, item), () => accumulator);

// An item whose transducer throws or rejects is dropped: the catcher gets the error and the item,
// and the accumulator stays as it was.
export const transducerTryCatch = /* @__PURE__ */ operator(
  (transducer, catcher) => {
    expectFunction(catcher);
    return (reducer) => {
      const tryer = transducer(reducer);
      return (accumulator, item, ...rest) => {
        const recover = catchWith(catcher, item, accumulator);
        try {
          const result = tryer(accumulator, item, ...rest);
          return pending(result)
            ? Promise.resolve(result).catch(recover)
            : result;
        } catch (error) {
          return recover(error);
        }
      };
    };
  }
);
