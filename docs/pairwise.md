# pairwise

[API index](../API.md) · Combine · [Source](../lib/pairwise.js)

Pass `pairwise` directly to a pipeline to visit adjacent items in one array. It replaces `items.slice(1).map((item, i) => [items[i], item])` and avoids creating the intermediate slice.

```js
import { pairwise, pipe } from "riocuru";

const stops = ["Paris", "Lyon", "Marseille"];
pipe(stops, pairwise);
// → [["Paris", "Lyon"], ["Lyon", "Marseille"]]
```

Each pair is ordered `[previous, current]`. Consecutive pairs overlap, so an array with four items gives three pairs. Empty and single-item arrays give `[]`.

```js
import { map, pairwise, pipe } from "riocuru";

const meterReadings = [120, 135, 143];
pipe(
  meterReadings,
  pairwise,
  map(([previous, current]) => current - previous)
);
// → [15, 8]
```

The input must be an array. Each pair is a new array holding the original values. Sparse slots contribute `undefined`. The input is unchanged.

For corresponding items in two arrays, use [zip](zip.md).

**Related ESLint rule** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
