# map

[API index](../API.md) · Iterate · [Source](../lib/map.js)

Compute one output per item in place of an array mapping wrapper or `Promise.all(items.map(fn))`. Async work can overlap. The callback receives the item, key and source, so wrap functions that interpret extra arguments.

```js
import { map, pipe } from "riocuru";

const asyncDouble = async (n) => n * 2;

await pipe([3, 1], map(asyncDouble));
// → [6, 2]
```

**Related ESLint rules** · [`riocuru/no-callprop-collection`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-callprop-collection.md) · [`riocuru/no-multi-arg-callback`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-multi-arg-callback.md)
