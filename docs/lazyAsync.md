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

For an input array or `Set`, and for arrays returned by `flatMap`, Riocuru checks stored entries
for already-started promises. This prevents an unread rejection from becoming
unhandled when a search stops early. Reading a rejected entry still throws its
original error. The check skips holes and leaves getters unevaluated. It also
works with Sets created in another JavaScript realm, such as an iframe.
A proxy that binds the Set iterator to its target is consumed as an ordinary
iterable. Unread promises behind the proxy need their own rejection handlers.

Some promise subclasses and proxies reject attempts to attach a handler.
Riocuru skips those entries during this check so an unread entry cannot
interrupt an earlier match. Handle their rejections at the source.

Checking an array takes time proportional to its stored entries, even with `first`.
For large batches, use an async generator to create promises on demand.

An iterator, such as `promises.values()`, cannot be checked without consuming it: a
promise which rejects before it is read is unhandled, and stops Node. Pass the array or
the `Set` itself.

```js
import { first, flatMap, lazyAsync, pipe } from "riocuru";

async function* loadUsers(ids) {
  for (const id of ids) yield fetch(`/users/${id}`);
}

await pipe([[1, 2, 3]], lazyAsync, flatMap(loadUsers), first);
// Only /users/1 is requested.
```

The eager and the `lazy` `flatMap` only add the items of an array.

Use `Array.fromAsync` or a `for await...of` loop to read the items, or `first`, `find`,
`some`, `every` and `reduce`, which return a promise. When one of them stops early, or
when a callback fails, the source is closed: the `finally` block of a generator runs.
If the initializer passed to `reduce` throws or rejects, the iterator closes before
reading the first item. Calling `return` with a rejected promise also closes an unread source.
If cleanup fails too, the original rejection takes precedence. When the return
value resolves, a cleanup failure rejects the call to `return`.
The iterator is single-use.

`size`, `isEmpty`, `last`, `includes`, `isIn`, `append` and `prepend` need all the items:
they throw a TypeError. Use `Array.fromAsync` first.

See [lazy](lazy.md) for synchronous callbacks: it is faster.
