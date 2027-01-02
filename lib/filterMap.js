import { parallel } from "./parallel.js";
import { filter } from "./filter.js";
import { mapEach } from "./mapEach.js";
import { next } from "./next.js";
import { pending } from "./pending.js";

const truthy = /* @__PURE__ */ filter(Boolean);

// The synchronous array path needs only the output. Once a promise appears,
// start the remaining calls in parallel and preserve their input order.
export const filterMap = (fn) => {
  const transform = mapEach(fn);
  return (items) => {
    if (typeof items === "string")
      return next(
        parallel([...items], (char, index) => fn(char, index, items)),
        (values) => values.filter(Boolean).join("")
      );
    if (ArrayBuffer.isView(items) && typeof items.length === "number")
      return next(parallel(items, fn), (values) =>
        items.constructor.from(values.filter(Boolean))
      );
    if (!Array.isArray(items)) return next(transform(items), truthy);
    const result = [];
    for (let i = 0; i < items.length; i++) {
      const value = fn(items[i], i, items);
      if (pending(value)) return finish(items, fn, i, value, result);
      if (value) result.push(value);
    }
    return result;
  };
};

function finish(items, fn, index, first, result) {
  const work = [first];
  try {
    for (let i = index + 1; i < items.length; i++)
      work.push(fn(items[i], i, items));
  } catch (error) {
    Promise.allSettled(work);
    throw error;
  }
  return Promise.all(work).then((values) => {
    for (const value of values) if (value) result.push(value);
    return result;
  });
}
