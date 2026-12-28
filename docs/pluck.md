# pluck

[API index](../API.md) · Read and update · [Source](../lib/pluck.js)

Extract the same field from every record in place of `map(get("id"))`. Use `get` alone for a single record.

```js
import { pipe, pluck } from "riocuru";

pipe([{ id: 2 }, { id: 5 }], pluck("id"));
// → [2, 5]
```

**Related ESLint rules** · [`riocuru/no-map-get`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-map-get.md)
