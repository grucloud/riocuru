# partition

[API index](../API.md) · Search and group · [Source](../lib/partition.js)

Split a collection into matches and nonmatches in one pass. Replace two filters that repeat the same test. Each result array preserves input order.

```js
import { get, partition, pipe } from "riocuru";

const orders = [
  { id: 1, paid: false },
  { id: 2, paid: true },
];
pipe(orders, partition(get("paid")));
// → [[{ id: 2, paid: true }], [{ id: 1, paid: false }]]
```

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
