# uniqBy

[API index](../API.md) · Combine · [Source](../lib/uniqBy.js)

Keep the first record per key without maintaining a separate set of seen keys. Choose `indexBy` when you want a lookup table and the last record instead.

```js
import { pipe, uniqBy } from "riocuru";

const contacts = [
  { email: "ana@example.com", name: "Ana" },
  { email: "ana@example.com", name: "A." },
];
pipe(contacts, uniqBy("email"));
// → [{ email: "ana@example.com", name: "Ana" }]
```

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
