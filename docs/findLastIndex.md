# findLastIndex

[API index](../API.md) · Search and group · [Source](../lib/findLastIndex.js)

Use `findLastIndex(test)` to get the original position of the last match. It replaces `callProp("findLastIndex", test)` and supports asynchronous predicates.

```js
import { findLastIndex, pipe, startsWith } from "riocuru";

const lines = ["[dev]", "region=eu-west-1", "[prod]", "region=us-east-1"];
pipe(lines, findLastIndex(startsWith("[")));
// → 2
```

The predicate receives the value, key or index, and source. The search works backwards, awaiting each decision before testing the next item. A miss returns `-1`. Objects and maps return the matching key, and sets return the matching value. A key or set value of `-1` is indistinguishable from a miss.

Arrays are searched directly. Other sources are collected first and must be finite. See [findLast](findLast.md) and [findIndex](findIndex.md).

An empty synchronous input returns `-1` immediately, even with an async callback. Use `await` when the input might be empty.

**Related ESLint rule** · [`riocuru/prefer-find-index`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-find-index.md)
