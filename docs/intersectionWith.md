# intersectionWith

[API index](../API.md) · Combine · [Source](../lib/intersectionWith.js)

Keep distinct representatives from the first array that match in every other array. Replace nested searches followed by deduplication. The comparator receives the candidate first.

```js
import { intersectionWith, pipe } from "riocuru";

const wishlist = [
  { id: 1, name: "Keyboard" },
  { id: 2, name: "Mouse" },
];
const inStock = [{ id: 2 }];
const sameId = (left, right) => left.id === right.id;
pipe([wishlist, inStock], intersectionWith(sameId));
// → [{ id: 2, name: "Mouse" }]
```

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
