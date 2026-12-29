# filter.deep

[API index](../API.md) · Iterate · [Source](../lib/filterDeep.js)

Use `filter.deep(test)` to keep matching leaf properties across a nested object. It replaces a recursive loop that builds a new object at every level.

```js
import { filter, pipe } from "riocuru";

const report = {
  region: "EU",
  sales: { orders: 12, refunds: 0, note: "updated" },
};
pipe(report, filter.deep(Number.isFinite));
// → { sales: { orders: 12, refunds: 0 } }
```

The predicate receives `(value, key, parent)` for each own enumerable string-keyed leaf in a plain object. A truthy result keeps the property. The parent is the original object. Dates and class instances count as leaves.

The stage copies plain objects and arrays, preserving shared references, cycles and empty containers. It descends into objects inside arrays and keeps every array position, including holes and scalar elements. Use [`filter`](filter.md) to select array elements.

Tests run concurrently. If any test returns a promise, the stage returns a promise and preserves key order. With no promises, including when there are no leaves, the result is synchronous.

See [`filterOut.deep`](filterOut.deep.md) to remove matches.

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
