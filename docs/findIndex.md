# findIndex

[API index](../API.md) · Search and group · [Source](../lib/findIndex.js)

Locate the first match when a caller needs its position. Replace a manual counter and early exit. A miss returns `-1`.

```js
import { findIndex, pipe } from "riocuru";

const positive = (n) => n > 0;

pipe([-2, 4, 7], findIndex(positive));
// → 1
```

**Related ESLint rules** · [`riocuru/prefer-find-index`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-find-index.md)
