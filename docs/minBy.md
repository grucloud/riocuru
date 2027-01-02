# minBy

[API index](../API.md) · Search and group · [Source](../lib/minBy.js)

Select the record with the smallest key without sorting an entire collection. The first minimum wins. Empty input yields `undefined`.

```js
import { minBy, pipe } from "riocuru";

const quotes = [
  { carrier: "Rail", price: 12 },
  { carrier: "Post", price: 8 },
];
pipe(quotes, minBy("price"));
// → { carrier: "Post", price: 8 }
```

Like [sortBy](sortBy.md), `minBy` ranks `null`, `undefined` and `NaN` together after all other keys. A record with a defined, non-NaN key wins over a missing key. If all keys are missing, the first record wins.

An empty synchronous collection returns `undefined` immediately, even with an async callback. Use `await` to handle both synchronous and pending results.

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
