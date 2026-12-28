# map.pool

[API index](../API.md) · Iterate · [Source](../lib/mapPool.js)

Limit concurrent work without writing a queue or splitting a list into batches. A positive integer caps outstanding work. Results keep input order.

```js
import { map, pipe } from "riocuru";

const asyncDouble = async (n) => n * 2;

await pipe([3, 1, 2], map.pool(2, asyncDouble));
// → [6, 2, 4]
```

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
