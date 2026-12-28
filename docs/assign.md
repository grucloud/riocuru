# assign

[API index](../API.md) · Construct data · [Source](../lib/assign.js)

Keep existing fields and derive several changes from the original record. Replace `row => ({ ...row, total: sum(row) })`. Each resolver sees the original record, including when another field changes.

```js
import { assign, get, pipe } from "riocuru";

const double = (n) => n * 2;

pipe({ n: 3 }, assign({ doubled: pipe(get("n"), double) }));
// → { n: 3, doubled: 6 }
```

**Related ESLint rules** · [`riocuru/no-manual-spread-assign`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-manual-spread-assign.md) · [`riocuru/no-object-assign-mutation`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-object-assign-mutation.md)
