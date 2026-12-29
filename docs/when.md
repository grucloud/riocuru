# when

[API index](../API.md) · Branch and recover · [Source](../lib/when.js)

Apply an update only when a test passes. It replaces a conditional like `order.total >= 50 ? freeShipping(order) : order`. A failed test returns the original input.

```js
import { get, gte, pipe, set, when } from "riocuru";

const cart = { total: 75, shipping: 5 };
pipe(cart, when(gte(get("total"), 50), set("shipping", 0)));
// → { total: 75, shipping: 0 }
```

**Related ESLint rules** · [`riocuru/prefer-when-unless`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-when-unless.md)
