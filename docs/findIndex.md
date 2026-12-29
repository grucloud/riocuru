# findIndex

[API index](../API.md) · Search and group · [Source](../lib/findIndex.js)

Locate the first match when a caller needs its position. Replace a manual counter and early exit. A miss returns `-1`.

```js
import { eq, findIndex, pipe } from "riocuru";

const steps = ["cart", "shipping", "payment"];
pipe(steps, findIndex(eq("shipping")));
// → 1
```

**Related ESLint rules** · [`riocuru/prefer-find-index`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-find-index.md)
