# groupBy

[API index](../API.md) · Search and group · [Source](../lib/groupBy.js)

Build a `Map` of arrays in place of a loop that initializes buckets and pushes rows. Each bucket keeps input order. Use `countBy` when only totals matter.

```js
import { groupBy, pipe } from "riocuru";

pipe(
  [
    { team: "a", id: 1 },
    { team: "a", id: 2 },
  ],
  groupBy("team")
);
// → new Map([["a", [{ team: "a", id: 1 }, { team: "a", id: 2 }]]])
```

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
