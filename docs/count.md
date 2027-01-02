# count

[API index](../API.md) · Iterate · [Source](../lib/count.js)

Count matching items. Use it in place of `pipe(orders, filter(get("paid")), size)`.

```js
import { count, get, pipe } from "riocuru";

const orders = [{ paid: true }, { paid: false }, { paid: true }];
pipe(orders, count(get("paid")));
// → 2
```

`count(test)` returns the number of truthy results. It keeps a running total without allocating a filtered collection. The predicate receives the value, key or index, and source. Empty input returns `0`.

A promise from the predicate or an async iterable makes the result a promise. Predicates run sequentially. Keep `filter` followed by `size` if you depend on parallel evaluation.

For exactly one match, write `pipe(orders, count(get("paid")), eq(1))`. For more than one, write `gt(count(get("paid")), 1)`: a single operand of `gt` is the left one. To know whether any item matches, use [some](some.md), which stops at the first one.

A hole in a sparse array counts as `undefined`, where `filter` skips it.

An empty synchronous input returns `0` immediately, even with an async callback. Use `await` when the input might be empty.

**Related ESLint** · [`riocuru/prefer-count`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-count.md)
