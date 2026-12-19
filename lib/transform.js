import { expectFunction, next, operator, pending, resolve } from "./core.js";
import { reduce } from "./collection.js";

// A transducer takes a reducer, (accumulator, item, key, collection) => accumulator,
// and returns another one. They compose with compose: the first transducer sees each item first.
const catchWith = (catcher, item, accumulator) => (error) =>
  next(catcher(error, item), () => accumulator);
// The items of flatMap are folded one at a time: an async reducer finishes before the next item.
function foldItems(reducer, accumulator, items, i) {
  for (; i < items.length; i++) {
    accumulator = reducer(accumulator, items[i]);
    if (pending(accumulator))
      return accumulator.then((acc) => foldItems(reducer, acc, items, i + 1));
  }
  return accumulator;
}
export const Transducer = {
  map: /* @__PURE__ */ operator(
    (fn) =>
      (reducer) =>
      (accumulator, item, ...rest) =>
        next(fn(item, ...rest), (value) => reducer(accumulator, value, ...rest))
  ),
  filter: /* @__PURE__ */ operator(
    (test) =>
      (reducer) =>
      (accumulator, item, ...rest) =>
        next(test(item, ...rest), (yes) =>
          yes ? reducer(accumulator, item, ...rest) : accumulator
        )
  ),
  // Like flatMap: an array result is folded item by item, any other result is one item.
  flatMap: /* @__PURE__ */ operator(
    (fn) =>
      (reducer) =>
      (accumulator, item, ...rest) =>
        next(fn(item, ...rest), (items) =>
          Array.isArray(items)
            ? foldItems(reducer, accumulator, items, 0)
            : reducer(accumulator, items, ...rest)
        )
  ),
  forEach: /* @__PURE__ */ operator(
    (fn) =>
      (reducer) =>
      (accumulator, item, ...rest) =>
        next(fn(item, ...rest), () => reducer(accumulator, item, ...rest))
  ),
  passthrough: (reducer) => reducer,
  // An item whose transducer throws or rejects is dropped: the catcher gets the error and the item,
  // and the accumulator stays as it was.
  tryCatch: /* @__PURE__ */ operator((transducer, catcher) => {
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
  }),
};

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
