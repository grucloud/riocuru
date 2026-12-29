# indexBy

[API index](../API.md) · Search and group · [Source](../lib/indexBy.js)

Build a `Map` for repeated lookups in place of searching the array for each request. For duplicate keys the last item wins. Use `groupBy` to retain all of them.

```js
import { get, indexBy, pipe } from "riocuru";

const users = [
  { id: 1, name: "Ana" },
  { id: 2, name: "Bo" },
];
pipe(users, indexBy("id"), get([2]));
// → { id: 2, name: "Bo" }
```

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
