# objOf

[API index](../API.md) · Construct data · [Source](../lib/objOf.js)

Wrap a result under one key when a caller expects an object. Replace `id => ({ id })` and avoid copying unrelated fields.

```js
import { get, objOf, pipe } from "riocuru";

const order = { id: 42, total: 80 };
pipe(order, get("id"), objOf("orderId"));
// → { orderId: 42 }
```

**Related ESLint rules** · [`riocuru/prefer-obj-of`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-obj-of.md)
