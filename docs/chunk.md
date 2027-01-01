# chunk

[API index](../API.md) · Strings and sequences · [Source](../lib/chunk.js)

Split a sequence into fixed-size batches. This replaces `Array.from({ length: Math.ceil(ids.length / 2) }, (_, i) => ids.slice(i * 2, (i + 1) * 2))`.

```js
import { chunk, pipe } from "riocuru";

const ids = [10, 11, 12, 13, 14];
pipe(ids, chunk(2));
// → [[10, 11], [12, 13], [14]]
```

`chunk(size)` accepts an array or string and returns an array of slices in input order. It keeps a shorter final slice. Empty input gives `[]`. The size must be a positive safe integer, otherwise creating the stage throws `RangeError`.

`pipe("abcdef", chunk(2))` gives `["ab", "cd", "ef"]`. String boundaries use UTF-16 code units, like [slice](slice.md).

**Related ESLint rule** · [`riocuru/prefer-chunk`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-chunk.md)
