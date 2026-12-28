# flatMap

[API index](../API.md) · Iterate · [Source](../lib/flatMap.js)

Produce zero, one or many results per item. Replace mapping each item to an array and then flattening a level.

```js
import { flatMap, pipe } from "riocuru";

const double = (n) => n * 2;

pipe(
  [1, 3],
  flatMap((n) => [n, double(n)])
);
// → [1, 2, 3, 6]
```

**Related ESLint rules** · [`riocuru/no-callprop-collection`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-callprop-collection.md) · [`riocuru/no-simple-transform`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-simple-transform.md)
