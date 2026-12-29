# map.series

[API index](../API.md) · Iterate · [Source](../lib/mapSeries.js)

Map items one at a time and collect the results in input order. Replace a loop that awaits each write and records its return value. Here each write returns the new chapter count.

```js
import { map, pipe } from "riocuru";

const saved = [];
const saveChapter = async (title) => saved.push(title);
await pipe(["Introduction", "Setup", "Usage"], map.series(saveChapter));
// → [1, 2, 3]
```

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
