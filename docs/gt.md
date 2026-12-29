# gt

[API index](../API.md) · [Compare](../API.md#compare) · [Source](../lib/gt.js)

Compare two selected values on the same input. Replace `cart => cart.requested > cart.available` with two selectors. With one operand, `gt(7)` tests `7 > input`.

```js
import { get, gt, pipe } from "riocuru";

const cart = { requested: 4, available: 2 };
pipe(cart, gt(get("requested"), get("available")));
// → true
```

**Related ESLint rules** · [`riocuru/no-strict-equality`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-strict-equality.md)
