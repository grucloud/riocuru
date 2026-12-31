import { asyncIterable } from "./asyncIterable.js";
import { pending } from "./pending.js";

const marked = new WeakSet();

export const markLazy = (iterator) => {
  marked.add(iterator);
  return iterator;
};

// The native helpers do not check the results of an iterator: a promise would give undefined items.
// Iterator.from can return the source itself, whereas this is always a new iterator, with the same
// cursor: it can be marked while the other references to the source stay eager.
export const syncIterator = (source) => {
  const iterator = Iterator.from(source);
  return Iterator.from({
    next: () => syncResult(iterator.next()),
    return: () => syncResult(iterator.return?.() ?? { done: true }),
  });
};

export const lazy = (source) => {
  if (asyncIterable(source))
    throw new TypeError("Expected a synchronous iterator");
  return markLazy(syncIterator(source));
};

export const isLazy = (source) => marked.has(source);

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

export const lazyMap = (fn, source) =>
  markLazy(source.map((value, index) => syncResult(fn(value, index, source))));

export const lazyFilter = (fn, source) =>
  markLazy(
    source.filter((value, index) => syncResult(fn(value, index, source)))
  );
