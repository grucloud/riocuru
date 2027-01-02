# findLast

[API index](../API.md) · Search and group · [Source](../lib/findLast.js)

Use `findLast(test)` to get the last value passing a predicate, or `undefined` on a miss. It replaces `filter(test), last`. On an array it searches from the end and stops at the first match.

```js
import { findLast, get, pipe } from "riocuru";

const builds = [
  { id: 41, passed: true },
  { id: 42, passed: true },
  { id: 43, passed: false },
];
pipe(builds, findLast(get("passed")));
// → { id: 42, passed: true }
```

The predicate receives the value, key or index, and original source. Async predicates run one at a time in reverse order. Other collections, including iterators and async iterables, are collected before searching, so they must be finite.

Use [findLastIndex](findLastIndex.md) for the position or [find](find.md) for the first match.

An empty synchronous collection returns `undefined` immediately, even with an async callback. Use `await` to handle both synchronous and pending results.

**Related ESLint rule** · [`riocuru/prefer-find`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-find.md)
