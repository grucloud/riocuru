# get

[API index](../API.md) · Read and update · [Source](../lib/get.js)

Read a nested field in place of a chain of optional property accesses. Use an array path for keys containing dots. A supplied fallback handles both `null` and `undefined`.

```js
import { get, pipe } from "riocuru";

const order = { customer: { name: "Ana" } };
pipe(order, get("customer.email", "No email provided"));
// → "No email provided"
```

**Related ESLint rules** · [`riocuru/prefer-get`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-get.md) · [`riocuru/no-dynamic-bracket-lookup`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-dynamic-bracket-lookup.md)
