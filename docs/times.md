# times

[API index](../API.md) · Strings and sequences · [Source](../lib/times.js)

Generate an array from a count. `times(fn)` replaces `Array.from({ length: count }, (_, index) => fn(index))`. The callback receives just the zero-based index.

```js
import { pipe, times } from "riocuru";

const pageCount = 3;
pipe(pageCount, times(index => index + 1));
// → [1, 2, 3]
```

The count must be a non-negative integer that fits an array length. Zero returns `[]` without calling the callback. The direct form `times(3, fn)` is also available. The recommended lint configuration prefers the pipeline form.

## Async results

```js
import { pipe, times } from "riocuru";

const loadPage = async index => ({ page: index + 1 });
await pipe(2, times(loadPage));
// → [{"page": 1}, {"page": 2}]
```

Callbacks start in index order without waiting for earlier results. If any result is a promise, the stage returns one promise for the array in the original order. To limit concurrency, use `pipe(pageCount, range(0), map.pool(4, loadPage))`.

With an async callback, TypeScript infers a promise for `pipe(3, times(loadPage))` and an empty tuple for `pipe(0, times(loadPage))`. A following synchronous stage also runs synchronously for zero. For example, `pipe(0, times(loadPage), pages => pages.length)` returns `0` immediately. If the count has type `number`, use `await` to handle both cases. Keep `Array.from` when you need individual promises for `Promise.allSettled` or `Promise.race`.

Use [range](range.md) for consecutive integers and [repeat](repeat.md) for copies of a string.

**Related ESLint rules** · [`riocuru/prefer-times`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-times.md) · [`riocuru/no-eager-combinator`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-eager-combinator.md)
