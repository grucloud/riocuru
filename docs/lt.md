# lt

[API index](../API.md) · [Compare](../API.md#compare) · [Source](../lib/lt.js)

Express a strict upper bound in place of `row => row.used < row.limit`. With one operand, `lt(0)` tests `0 < input` and selects positive numbers.

```js
import { get, lt, pipe } from "riocuru";

const account = { used: 3, limit: 4 };
pipe(account, lt(get("used"), get("limit")));
// → true
```

**Related ESLint rules** · [`riocuru/no-strict-equality`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-strict-equality.md)
