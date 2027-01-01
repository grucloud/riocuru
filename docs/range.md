# range

[API index](../API.md) · Strings and sequences · [Source](../lib/range.js)

Generate consecutive integer indices. Use it in place of `Array.from({ length: pageCount }, (_, index) => index)`.

```js
import { pipe, range } from "riocuru";

const pageCount = 4;
pipe(pageCount, range(0));
// → [0, 1, 2, 3]
```

`range(start)` builds a stage that receives the exclusive end. `range(1, 4)` immediately returns `[1, 2, 3]`. Both bounds must be safe integers. A start at or above the end gives `[]`.

The result is an array, so its memory use grows with the number of integers.

**Related ESLint** · [`riocuru/prefer-range`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-range.md)
