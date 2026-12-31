import { asyncIterable } from "./asyncIterable.js";
import { pending } from "./pending.js";
import { withStages } from "./stages.js";

// The native helpers do not check the results of an iterator: a promise would give undefined items.
// Iterator.from can return the source itself, whereas this is always a new iterator, with the same
// cursor: it can be marked while the other references to the source stay eager.
// As a generator, it stays closed after its end, an error or an early return, even when the source
// can still be read: an array iterator has no return method.
export const syncIterator = (source) => {
  const iterator = Iterator.from(source);
  let closed = false;
  return Iterator.from({
    next() {
      if (closed) return { value: undefined, done: true };
      try {
        const result = syncResult(iterator.next());
        if (result.done) closed = true;
        return result;
      } catch (error) {
        closed = true;
        throw error;
      }
    },
    return() {
      if (closed) return { value: undefined, done: true };
      closed = true;
      return syncResult(
        iterator.return?.() ?? { value: undefined, done: true }
      );
    },
  });
};

export const lazy = (source) => {
  if (asyncIterable(source))
    throw new TypeError("Expected a synchronous iterator: use lazyAsync");
  return withStages(syncIterator(source), lazyStages);
};

export const isIterator = (source) =>
  typeof source?.next === "function" &&
  typeof source?.[Symbol.iterator] === "function";

// An async generator, but not a stream, which is an object with its own properties
const isAsyncIterator = (source) =>
  typeof source?.next === "function" && asyncIterable(source);

// For the operations which need all the items at once, and would give a wrong result
export const rejectIterator = (value, name) => {
  if (isIterator(value))
    throw new TypeError(
      `${name} cannot read an iterator: use Array.from first`
    );
  if (isAsyncIterator(value))
    throw new TypeError(
      `${name} cannot read an async iterator: use Array.fromAsync first`
    );
  return value;
};

export const syncResult = (value) => {
  if (pending(value)) {
    // The unsupported promise may reject after the synchronous error.
    Promise.resolve(value).catch(() => {});
    throw new TypeError("Iterators and lazy callbacks must be synchronous");
  }
  return value;
};

// The native iterator helper of each stage
const lazyStages = {
  map: (fn, source) =>
    withStages(
      source.map((value, index) => syncResult(fn(value, index, source))),
      lazyStages
    ),
  filter: (fn, source) =>
    withStages(
      source.filter((value, index) => syncResult(fn(value, index, source))),
      lazyStages
    ),
  flatMap: (fn, source) =>
    withStages(
      source.flatMap((value, index) => {
        const item = syncResult(fn(value, index, source));
        return Array.isArray(item) ? Array.prototype.values.call(item) : [item];
      }),
      lazyStages
    ),
  take: (count, source) => withStages(source.take(count), lazyStages),
  drop: (count, source) => withStages(source.drop(count), lazyStages),
};
