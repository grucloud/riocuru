# dropLast

[API index](../API.md) · Strings and sequences · [Source](../lib/dropLast.js)

Use `dropLast(count)` to remove a suffix without modifying the input. It replaces `slice(0, -count)` for positive counts and handles zero explicitly.

```js
import { dropLast, pipe } from "riocuru";

const folders = ["home", "reports", "archive"];
pipe(folders, dropLast(1));
// → ["home", "reports"]
```

A count of zero keeps everything. A count greater than the length returns an empty sequence. The count must be a non-negative safe integer.

Arrays, strings and typed arrays retain their sequence type. String counts use UTF-16 code units. For the other end of the sequence, see [drop](drop.md). To keep the suffix, see [takeLast](takeLast.md).

**Related ESLint rule** · [`riocuru/no-method-wrapper`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-method-wrapper.md)
