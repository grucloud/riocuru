# minBy

[API index](../API.md) · Search and group · [Source](../lib/minBy.js)

Select the record with the smallest key without sorting an entire collection. The first minimum wins. Empty input yields `undefined`.

```js
import { minBy, pipe } from "riocuru";

pipe([{ price: 5 }, { price: 3 }], minBy("price"));
// → { price: 3 }
```

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
