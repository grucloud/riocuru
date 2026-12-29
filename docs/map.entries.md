# map.entries

[API index](../API.md) · Iterate · [Source](../lib/mapEntries.js)

Transform keys and values together. Replace `Object.fromEntries(Object.entries(record).map(fn))`. Return a new key and value pair from each callback.

```js
import { map, pipe } from "riocuru";

const headers = { Accept: "text/html", "Content-Type": "text/plain" };
pipe(
  headers,
  map.entries(([name, value]) => [name.toLowerCase(), value])
);
// → { accept: "text/html", "content-type": "text/plain" }
```

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
