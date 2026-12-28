# includes

[API index](../API.md) · Inspect collections · [Source](../lib/includes.js)

Fix the item and receive the collection. Replace `items => items.includes("a")`. For a plain object the search checks values. Use `has` for keys.

```js
import { includes, pipe } from "riocuru";

pipe(["a", "b"], includes("a"));
// → true
```

**Related ESLint rules** · [`riocuru/no-manual-includes`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-manual-includes.md)
