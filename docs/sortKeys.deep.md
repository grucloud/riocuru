# sortKeys.deep

[API index](../API.md) · Read and update · [Source](../lib/sortKeysDeep.js)

Use `sortKeys.deep()` to make nested records easier to compare in a diff. It replaces a recursive walk that sorts each plain object's keys, including objects inside arrays.

```js
import { pipe, sortKeys } from "riocuru";

const order = { total: 20, items: [{ sku: "A", quantity: 2 }] };
pipe(order, sortKeys.deep());
// → { items: [{ quantity: 2, sku: "A" }], total: 20 }
```

The stage copies plain objects and arrays without changing the input. It preserves array order, holes, shared references and cycles. Dates and other class instances pass through unchanged.

## Skip selected fields

`exclude` matches exact property names at any depth. The key still takes its sorted position in the parent. Its entire value keeps its original reference and order.

```js
const role = {
  policy: { Version: "2012-10-17", Statement: [] },
  name: "reader",
};
pipe(role, sortKeys.deep({ exclude: ["policy"] }));
// → { name: "reader", policy: { Version: "2012-10-17", Statement: [] } }
```

## Custom order

Pass a synchronous `compare(left, right)` to order string keys at every level. The default uses `localeCompare`. The same [key ordering rules as `sortKeys`](sortKeys.md#custom-order) apply.

```js
const descending = (left, right) => right.localeCompare(left);
pipe(order, sortKeys.deep({ compare: descending }));
// → { total: 20, items: [{ sku: "A", quantity: 2 }] }
```

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
