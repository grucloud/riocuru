# isIn

[API index](../API.md) · Inspect collections · [Source](../lib/isIn.js)

Fix the collection and receive the item. Replace `status => allowed.includes(status)` when filtering many inputs against one list.

```js
import { filter, isIn, pipe } from "riocuru";

pipe(["closed", "open"], filter(isIn(["new", "open"])));
// → ["open"]
```

**Related ESLint rules** · [`riocuru/no-manual-includes`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-manual-includes.md)
