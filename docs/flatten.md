# flatten

[API index](../API.md) · Iterate · [Source](../lib/flatten.js)

Join one level of nested arrays in place of `items.flat(1)`. Use this when the inner arrays already exist.

```js
import { flatten, pipe } from "riocuru";

pipe(
  [
    [1, 2],
    [3, [4]],
  ],
  flatten
);
// → [1, 2, 3, [4]]
```

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
