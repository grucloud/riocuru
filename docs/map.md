# map

[API index](../API.md) · Iterate · [Source](../lib/map.js)

Compute one output per item in place of an array mapping wrapper or `Promise.all(items.map(fn))`. Async work can overlap. The callback receives the item, key and source, so wrap functions that interpret extra arguments.

```js
import { map, pipe } from "riocuru";

const products = [
  { price: 12, quantity: 3 },
  { price: 5, quantity: 2 },
];
pipe(
  products,
  map(({ price, quantity }) => price * quantity)
);
// → [36, 10]
```

Use [`map.deep`](map.deep.md) to transform leaf properties in nested records.

**Related ESLint rules** · [`riocuru/no-callprop-collection`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-callprop-collection.md) · [`riocuru/no-multi-arg-callback`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-multi-arg-callback.md)
