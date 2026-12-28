import { next } from "./next.js";
import { operator } from "./operator.js";
import { reduce } from "./reduce.js";
import { resolve } from "./resolve.js";

// Like concat: an array item adds its items, one level.
const concat = (array, item) => {
  if (Array.isArray(item))
    for (let i = 0; i < item.length; i++) array.push(item[i]);
  else array.push(item);
  return array;
};

const push = (array, item) => {
  array.push(item);
  return array;
};

const isTypedArray = (value) =>
  ArrayBuffer.isView(value) && !(value instanceof DataView);

// Where the items go, chosen from the initial value. The initial value is copied, never changed:
// the same transform can run again.
function sinkOf(initial) {
  if (initial == null)
    return { start: initial, step: (acc) => acc, end: (acc) => acc };
  if (Array.isArray(initial))
    return { start: [...initial], step: concat, end: (acc) => acc };
  if (typeof initial === "string")
    return { start: [initial], step: push, end: (parts) => parts.join("") };
  if (initial instanceof Set)
    return {
      start: new Set(initial),
      step: (set, item) => {
        if (Array.isArray(item)) for (const value of item) set.add(value);
        else set.add(item);
        return set;
      },
      end: (set) => set,
    };
  if (isTypedArray(initial))
    return {
      start: [...initial],
      step: concat,
      end: (items) => new initial.constructor(items),
    };
  if (typeof initial.write === "function")
    return {
      start: initial,
      step: (sink, item) => {
        sink.write(item);
        return sink;
      },
      end: (sink) => sink,
    };
  if (typeof initial.concat === "function")
    return {
      start: initial,
      step: (acc, item) => acc.concat(item),
      end: (acc) => acc,
    };
  if (typeof initial === "object")
    return {
      start: { ...initial },
      step: (acc, item) => Object.assign(acc, item),
      end: (acc) => acc,
    };
  throw new TypeError(
    "Expected an array, a string, a set, a typed array, an object, null, or an object with write or concat"
  );
}

export const transform = /* @__PURE__ */ operator(
  (transducer, initial) => (collection) =>
    next(resolve(initial, [collection]), (value) => {
      const sink = sinkOf(value);
      return next(
        reduce(transducer(sink.step), () => sink.start)(collection),
        sink.end
      );
    })
);
