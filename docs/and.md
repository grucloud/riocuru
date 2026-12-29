# and

[API index](../API.md) · [Compare](../API.md#compare) · [Source](../lib/and.js)

Require all tests on the same input in place of chaining calls with logical AND. Stop at the first falsy result and return a boolean. Pass tests as separate arguments.

```js
import { and, get, not, pipe } from "riocuru";

const order = { paid: true, shipped: false };
pipe(order, and(get("paid"), not(get("shipped"))));
// → true
```

**Related ESLint rules** · [`riocuru/no-logical-operators`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-logical-operators.md) · [`riocuru/prefer-variadic-pipe`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-variadic-pipe.md)
