# isDeepEqual

[API index](../API.md) · [Compare](../API.md#compare) · [Source](../lib/isDeepEqual.js)

Compare nested data in place of stringifying both sides or checking object identity. Plain object key order is irrelevant. Maps and sets compare in iteration order. Use acyclic data.

```js
import { isDeepEqual, pipe } from "riocuru";

const saved = { theme: "dark", alerts: { email: true } };
const draft = { alerts: { email: true }, theme: "dark" };
pipe(draft, isDeepEqual(saved));
// → true
```

**Related ESLint rules** · [`riocuru/no-strict-equality`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-strict-equality.md)
