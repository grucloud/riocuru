# groupBy

[API index](../API.md) · Search and group · [Source](../lib/groupBy.js)

Build a `Map` of arrays in place of a loop that initializes buckets and pushes rows. Each bucket keeps input order. Use `countBy` when only totals matter.

```js
import { get, groupBy, pipe, pluck } from "riocuru";

const orders = [
  { id: 1, status: "open" },
  { id: 2, status: "paid" },
  { id: 3, status: "open" },
];
pipe(orders, groupBy("status"), get("open"), pluck("id"));
// → [1, 3]
```

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
