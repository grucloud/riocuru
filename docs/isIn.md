# isIn

[API index](../API.md) · Inspect collections · [Source](../lib/isIn.js)

Fix the collection and receive the item. Replace `status => allowed.includes(status)` when filtering many inputs against one list.

```js
import { filter, get, isIn, pipe } from "riocuru";

const allowed = ["draft", "review"];
const posts = [{ status: "published" }, { status: "draft" }];
pipe(posts, filter(pipe(get("status"), isIn(allowed))));
// → [{ status: "draft" }]
```

**Related ESLint rules** · [`riocuru/no-manual-includes`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-manual-includes.md)
