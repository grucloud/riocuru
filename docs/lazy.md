# lazy

[API index](../API.md) · Iterate · [Source](../lib/lazy.js)

Convert an iterable or iterator into an explicitly lazy synchronous ES2025 iterator.
Riocuru's `map`, `map.call`, `pluck`, `filter`, `filterOut`, `flatMap`,
`take` and `drop` preserve this mode. Other operations retain their existing
semantics. In particular, `map.series` and `map.pool` are eager.

```js
import { pipe, lazy, filter, map, take } from "riocuru";

pipe(
  [1, 2, 3, 4, 5, 6],
  lazy,
  filter((n) => n % 2 === 0),
  map((n) => n * 10),
  take(2),
  Array.from
);
// [20, 40]
```

The callbacks run only as the iterator is consumed. They receive the item,
its index in that stage, and the source iterator. They must be synchronous:
a returned promise causes a TypeError at consumption time.

An async iterable is rejected immediately: use [lazyAsync](lazyAsync.md). A bare iterator whose `next()`
returns a promise is rejected on the first pull.

Wrapping an iterator shares its cursor. Only the wrapper opts into lazy
operators. Other references keep their eager behavior, and consuming either
reference advances the same iterator.

A lazy iterator is single-use, and stays closed after its end, an error or an early stop, such
as `first`. The original cursor can still be read when it cannot be closed, as `items.values()`. Use `Array.from` to materialize it,
or `first`, `find`, `some`, `every` and `reduce` to consume it directly.
Search and reduction retain their existing callback and async semantics.
Only explicit Riocuru lazy stages preserve the opt-in marker: wrap results
from directly invoked native iterator helpers in `lazy` again if necessary.

`size`, `isEmpty`, `last`, `includes`, `isIn`, `append`, `prepend` and `differenceWith` need all the
items: they throw a TypeError on an iterator, lazy or not. Use `Array.from` first, or `Array.fromAsync` for an async generator, which they refuse too.

A `Map` gives its `[key, value]` pairs, as in a `for...of` loop, whereas `map` and `filter`
get the values of an ordinary `Map`. Use `lazy(scores.values())` for the values only.

For asynchronous callbacks or an async iterable, use [lazyAsync](lazyAsync.md), or the
ordinary eager operators, which read all the items.
