# omit

[API index](../API.md) · Read and update · [Source](../lib/omit.js)

Remove named paths from a copy. Replace destructuring with a rest binding or deleting fields on a copied object.

```js
import { omit, pipe } from "riocuru";

const order = { id: 42, status: "paid", internalNotes: "Call before delivery" };
pipe(order, omit("internalNotes"));
// → { id: 42, status: "paid" }
```

**Related ESLint rules** · [`riocuru/no-manual-omit`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-manual-omit.md)
