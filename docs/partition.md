# partition

[API index](../API.md) · Search and group · [Source](../lib/partition.js)

Split a collection into matches and nonmatches in one pass. Replace two filters that repeat the same test. Each result array preserves input order.

```js
import { partition, pipe } from "riocuru";

const positive = (n) => n > 0;

pipe([2, -1, 3, 0], partition(positive));
// → [[2, 3], [-1, 0]]
```

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
