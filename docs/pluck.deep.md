# pluck.deep

[API index](../API.md) · Read and update · [Source](../lib/pluckDeep.js)

Use `pluck.deep(name)` to collect the same field from records at any depth. It replaces a recursive search through nested objects and arrays.

```js
import { pipe, pluck, uniq } from "riocuru";

const team = {
  users: [{ name: "Alice" }, { name: "Bob" }],
  owner: { name: "Alice" },
};
pipe(team, pluck.deep("name"));
// → ["Alice", "Bob", "Alice"]
```

Results follow depth-first traversal order and include duplicates. Add `uniq` to keep the first occurrence of each value.

```js
pipe(team, pluck.deep("name"), uniq);
// → ["Alice", "Bob"]
```

The name is an exact, case-sensitive string. A dot is part of the name. For a known path in each record, use [`pluck`](pluck.md).

Only leaf properties match. A matching field containing a plain object or array is searched recursively. Array indices and missing fields are skipped. Explicit `null` and `undefined` values are included. Shared records contribute once per path and cycles are skipped.

Use [`values.deep()`](values.deep.md) to collect every leaf.

**Related ESLint rules** · [`riocuru/no-map-get`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-map-get.md)
