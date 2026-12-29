# filterOut

[API index](../API.md) · Iterate · [Source](../lib/filterOut.js)

Remove matches without a negating wrapper. Replace `filter(not(isEmpty))` when the exclusion is easier to name than the items to keep.

```js
import { filterOut, get, pipe } from "riocuru";

const tasks = [
  { title: "Pack", done: true },
  { title: "Ship", done: false },
];
pipe(tasks, filterOut(get("done")));
// → [{ title: "Ship", done: false }]
```

**Related ESLint rules** · [`riocuru/no-filter-not`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-filter-not.md)
