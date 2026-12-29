# assign

[API index](../API.md) · Construct data · [Source](../lib/assign.js)

Keep existing fields and derive several changes from the original record. Replace `row => ({ ...row, total: sum(row) })`. Each resolver sees the original record, including when another field changes.

```js
import { assign, pipe } from "riocuru";

const line = { price: 12, quantity: 3 };
pipe(line, assign({ total: ({ price, quantity }) => price * quantity }));
// → { price: 12, quantity: 3, total: 36 }
```

**Related ESLint rules** · [`riocuru/no-manual-spread-assign`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-manual-spread-assign.md) · [`riocuru/no-object-assign-mutation`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-object-assign-mutation.md)
