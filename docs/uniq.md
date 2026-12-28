# uniq

[API index](../API.md) · Combine · [Source](../lib/uniq.js)

Keep one copy of each value in place of `items => [...new Set(items)]`. Objects match by reference. Use `uniqBy` for records with equal fields.

```js
import { pipe, uniq } from "riocuru";

pipe([2, 1, 2], uniq);
// → [2, 1]
```

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
