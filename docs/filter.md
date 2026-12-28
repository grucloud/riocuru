# filter

[API index](../API.md) · Iterate · [Source](../lib/filter.js)

Keep the items that pass a test. Replace a conditional push loop. Unlike native array filtering, a promise returned by the test is resolved before the decision.

```js
import { filter, pipe } from "riocuru";

const positive = (n) => n > 0;

pipe([-1, 2, 0, 4], filter(positive));
// → [2, 4]
```

**Related ESLint rules** · [`riocuru/no-callprop-collection`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-callprop-collection.md) · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
