import { asyncIterable } from "./asyncIterable.js";
import { isFunction } from "./isFunction.js";
import { iterable } from "./iterable.js";
import { resolve } from "./resolve.js";
import { withStages } from "./stages.js";

const iteratorOf = (source) => {
  if (Array.isArray(source)) observePromises(source);
  else if (source instanceof Set) source.forEach(observeEntry);
  if (asyncIterable(source)) return source[Symbol.asyncIterator]();
  if (iterable(source)) return source[Symbol.iterator]();
  if (isFunction(source?.next)) return source;
  throw new TypeError("Expected an iterable, an async iterable or an iterator");
};

// A for await loop closes its source when it stops early, but a generator which has not started
// has no loop yet.
const generate = (source, generator) => {
  const items = { [Symbol.asyncIterator]: () => source };
  const iterator = generator(items);
  let started = false;
  return withStages(
    {
      next() {
        started = true;
        return iterator.next();
      },
      async return(value) {
        // Claim cleanup before a concurrent next or return can change the state.
        const closeSource = !started;
        started = true;
        try {
          return await iterator.return(value);
        } finally {
          if (closeSource) await source.return?.();
        }
      },
      [Symbol.asyncIterator]() {
        return this;
      },
    },
    asyncStages
  );
};

// Handle already-started promises without evaluating accessors or thenables.
// Reading the original promise still propagates its rejection.
const ignore = () => {};
const observeEntry = (item) => {
  if (item === null || typeof item !== "object") return;
  // Not item.catch, which starts a promise that a subclass runs on demand
  if (item instanceof Promise)
    Promise.prototype.then.call(item, undefined, ignore);
  else if (!(item instanceof Object)) {
    // A foreign realm has its own Promise and Object prototypes. The native
    // method checks the internal Promise brand without reading item.then.
    try {
      Promise.prototype.then.call(item, undefined, ignore);
    } catch {
      // Foreign records and null-prototype objects are not promises.
    }
  }
};

const observePromises = (items) => {
  // Dense arrays need no key list. At the first hole switch to stored
  // indices, so a sparse array costs work proportional to its entries.
  for (let i = 0; i < items.length; i++) {
    const entry = Object.getOwnPropertyDescriptor(items, i);
    if (entry) {
      observeEntry(entry.value);
      continue;
    }
    for (const key of Object.getOwnPropertyNames(items)) {
      const index = key >>> 0;
      if (index > i && index < items.length && String(index) === key)
        observeEntry(Object.getOwnPropertyDescriptor(items, key)?.value);
    }
    break;
  }
};

const asyncStages = {
  async initialize(initial, source) {
    // The fold has not entered its for-await loop yet.
    try {
      return await resolve(initial, [source]);
    } catch (error) {
      await source.return().catch(() => {});
      throw error;
    }
  },
  map: (fn, source) =>
    generate(source, async function* (items) {
      let index = 0;
      for await (const item of items) yield fn(item, index++, source);
    }),
  filter: (fn, source) =>
    generate(source, async function* (items) {
      let index = 0;
      for await (const item of items)
        if (await fn(item, index++, source)) yield item;
    }),
  flatMap: (fn, source) =>
    generate(source, async function* (items) {
      let index = 0;
      for await (const item of items) {
        const result = await fn(item, index++, source);
        if (Array.isArray(result)) observePromises(result);
        // Not yield*, which does not wait for the promises of an async iterable
        if (Array.isArray(result) || asyncIterable(result))
          for await (const inner of result) yield inner;
        else yield result;
      }
    }),
  take: (count, source) =>
    generate(source, async function* (items) {
      if (count === 0) {
        await source.return();
        return;
      }
      let left = count;
      for await (const item of items) {
        yield item;
        if (--left === 0) return;
      }
    }),
  drop: (count, source) =>
    generate(source, async function* (items) {
      let left = count;
      for await (const item of items)
        if (left === 0) yield item;
        else left--;
    }),
};

// The items of an ordinary iterable can be promises: yield waits for them, but yield* does not.
export const lazyAsync = (source) =>
  generate(iteratorOf(source), async function* (items) {
    for await (const item of items) yield item;
  });
