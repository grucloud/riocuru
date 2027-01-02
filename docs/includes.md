# includes

[API index](../API.md) · Inspect collections · [Source](../lib/includes.js)

Fix the item and receive the collection. Replace `permissions => permissions.includes("write")`. For a plain object the search checks values. Use `has` for keys.

```js
import { get, includes, pipe } from "riocuru";

const user = { permissions: ["read", "write"] };
pipe(user, get("permissions"), includes("write"));
// → true
```

For plain objects, membership checks own enumerable string-keyed values. Properties named `includes` or `values` are treated as data. This also applies to `intersection` and `difference`.

**Related ESLint rules** · [`riocuru/no-manual-includes`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-manual-includes.md)
