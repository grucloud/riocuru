# lazyAsync

[API index](../API.md) · Iterate · [Source](../lib/lazyAsync.js)

Convert an async iterable, an iterable or an iterator into a lazy asynchronous iterator.
`map`, `map.call`, `pluck`, `filter`, `filterOut`, `flatMap`, `take` and `drop` then
read one item at a time, and their callbacks can return promises.

```js
import { find, flatMap, get, lazyAsync, pipe } from "riocuru";

async function* listPages() {
  yield { Items: [{ id: 1 }, { id: 2 }] };
  yield { Items: [{ id: 3 }, { id: 4 }] };
  yield { Items: [{ id: 5 }] }; // Never read
}

await pipe(
  listPages(),
  lazyAsync,
  flatMap(get("Items", [])),
  find(({ id }) => id === 3)
);
// { id: 3 }
```

Without `lazyAsync`, the first `map`, `filter` or `flatMap` reads an async iterable to its
end before the next stage starts: all the pages are requested, and an endless stream never
gives a result.

It also runs the requests of an array one by one, until one matches:

```js
import { find, get, lazyAsync, map, pipe } from "riocuru";

const check = async (host) => ({ host, up: host === "b" });

await pipe(["a", "b", "c"], lazyAsync, map(check), find(get("up")));
// { host: "b", up: true }, and "c" is not checked
```

The items are read in order, and a callback finishes before the next item is read. To run
several callbacks at the same time, use `map` or [`map.pool`](map.pool.md) without
`lazyAsync`: `map.pool`, `map.series` and `forEach` read all the items first, even from a
lazy iterator.

The callbacks receive the item, its index in that stage, and the source iterator.
The promises in an array are awaited before the first callback.

`flatMap` adds each item of an array or of an async iterable, such as a paginator or a
stream, and any other result as one item:

```js
import { flatMap, get, lazyAsync, pipe, take } from "riocuru";

async function* scan(table) {
  yield { Items: [`${table} 1`, `${table} 2`] };
  yield { Items: [`${table} 3`] };
}

await pipe(
  ["users", "orders"],
  lazyAsync,
  flatMap(scan),
  flatMap(get("Items")),
  take(4),
  Array.fromAsync
);
// ["users 1", "users 2", "users 3", "orders 1"]
```

The eager and the `lazy` `flatMap` only add the items of an array.

Use `Array.fromAsync` or a `for await...of` loop to read the items, or `first`, `find`,
`some`, `every` and `reduce`, which return a promise. When one of them stops early, or
when a callback fails, the source is closed: the `finally` block of a generator runs.
The iterator is single-use.

`size`, `isEmpty`, `last`, `includes`, `isIn`, `append` and `prepend` need all the items:
they throw a TypeError. Use `Array.fromAsync` first.

See [lazy](lazy.md) for synchronous callbacks: it is faster.
