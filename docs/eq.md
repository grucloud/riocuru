# eq

[API index](../API.md) · [Compare](../API.md#compare) · [Source](../lib/eq.js)

Replace a strict equality wrapper with a reusable predicate. Dates compare by timestamp. Two function operands both receive the same input, so two fields can be compared directly.

```js
import { eq, get, pipe } from "riocuru";

const invoice = { paid: 75, due: 75 };
pipe(invoice, eq(get("paid"), get("due")));
// → true
```

**Related ESLint rules** · [`riocuru/no-strict-equality`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-strict-equality.md)
