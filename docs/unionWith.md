# unionWith

[API index](../API.md) · Combine · [Source](../lib/unionWith.js)

Combine arrays and keep the first representative of each match. Replace concatenation followed by a manual duplicate search when object identity is insufficient.

```js
import { pipe, unionWith } from "riocuru";

const owners = [{ id: 1, name: "Ana" }];
const editors = [
  { id: 1, name: "Ana" },
  { id: 2, name: "Bo" },
];
const sameId = (left, right) => left.id === right.id;
pipe([owners, editors], unionWith(sameId));
// → [ { id: 1, name: "Ana" }, { id: 2, name: "Bo" }]
```

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
