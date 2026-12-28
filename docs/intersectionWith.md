# intersectionWith

[API index](../API.md) · Combine · [Source](../lib/intersectionWith.js)

Keep distinct representatives from the first array that match in every other array. Replace nested searches followed by deduplication. The comparator receives the candidate first.

```js
import { intersectionWith, pipe } from "riocuru";

const sameId = (left, right) => left.id === right.id;

pipe([[{ id: 1 }, { id: 2 }], [{ id: 2 }]], intersectionWith(sameId));
// → [{ id: 2 }]
```

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
