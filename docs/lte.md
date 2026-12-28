# lte

[API index](../API.md) · [Compare](../API.md#compare) · [Source](../lib/lte.js)

Include the upper boundary in a test such as `row => row.cost <= 10`. With one operand, `lte(10)` tests `10 <= input`.

```js
import { get, lte, pipe } from "riocuru";

pipe({ cost: 10 }, lte(get("cost"), 10));
// → true
```

**Related ESLint rules** · [`riocuru/no-strict-equality`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-strict-equality.md)
