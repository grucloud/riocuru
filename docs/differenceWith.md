# differenceWith

[API index](../API.md) · Combine · [Source](../lib/differenceWith.js)

Exclude records using a custom comparison in place of a filter with a nested search. Configure the candidate array first. The stage receives the exclusions. Unmatched duplicates remain.

```js
import { differenceWith, pipe } from "riocuru";

const invited = [
  { id: 1, name: "Ana" },
  { id: 2, name: "Bo" },
];
const confirmed = [{ id: 2 }];
const sameId = (left, right) => left.id === right.id;
pipe(confirmed, differenceWith(sameId, invited));
// → [{ id: 1, name: "Ana" }]
```

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
