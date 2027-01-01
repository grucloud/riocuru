# lastIndexOf

[API index](../API.md) · Strings and sequences · [Source](../lib/lastIndexOf.js)

Find the last occurrence of a value. Use it in place of `pipe(path, callProp("lastIndexOf", "/"))`.

```js
import { lastIndexOf, pipe } from "riocuru";

const path = "src/lib/index.js";
pipe(path, lastIndexOf("/"));
// → 7
```

`lastIndexOf(item, fromIndex?)` searches backwards from the end or from the supplied inclusive position. It returns `-1` when the value is missing.

`pipe(["test", "build", "test"], lastIndexOf("test", 1))` returns `0`. Arrays use strict equality and count negative offsets from the end. Strings return a UTF-16 code unit index and clamp negative offsets to zero. Use [findLastIndex](findLastIndex.md) for a predicate.

**Related ESLint** · [`riocuru/no-callprop-method`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-callprop-method.md) · [`riocuru/no-method-wrapper`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-method-wrapper.md)
