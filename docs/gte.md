# gte

[API index](../API.md) · [Compare](../API.md#compare) · [Source](../lib/gte.js)

Include the boundary in a threshold test such as `order => order.total >= 50`. With one operand, `gte(50)` tests `50 >= input`.

```js
import { get, gte, pipe } from "riocuru";

const order = { total: 50 };
pipe(order, gte(get("total"), 50));
// → true
```

**Related ESLint rules** · [`riocuru/no-strict-equality`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-strict-equality.md)
