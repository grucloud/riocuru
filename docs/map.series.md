# map.series

[API index](../API.md) · Iterate · [Source](../lib/mapSeries.js)

Map in order when starting a later task must wait for the previous one. Replace a loop that awaits each item and pushes the result.

```js
import { map, pipe } from "riocuru";

const asyncDouble = async (n) => n * 2;

await pipe([1, 3], map.series(asyncDouble));
// → [2, 6]
```

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
