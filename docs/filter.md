# filter

[API index](../API.md) · Iterate · [Source](../lib/filter.js)

Keep the items that pass a test. Replace a conditional push loop. Unlike native array filtering, a promise returned by the test is resolved before the decision.

```js
import { filter, get, pipe } from "riocuru";

const orders = [
  { id: 1, paid: true },
  { id: 2, paid: false },
];
pipe(orders, filter(get("paid")));
// → [{ id: 1, paid: true }]
```

Use [`filter.deep`](filter.deep.md) to filter nested object properties.

**Related ESLint rules** · [`riocuru/no-callprop-collection`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-callprop-collection.md) · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
