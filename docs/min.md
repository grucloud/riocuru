# min

[API index](../API.md) · Iterate · [Source](../lib/min.js)

Find the smallest numeric value. Use it in place of `Math.min(...prices)`.

```js
import { min, pipe } from "riocuru";

const prices = [19, 12, 25];
pipe(prices, min);
// → 12
```

Pass `min` directly as a stage. It reads numbers in one pass without spreading them into a function call. Empty input returns `Infinity`, and so does `null` or `undefined`, where `Math.min(...null)` throws. Check first when the collection can be missing. A `NaN` value makes the result `NaN`.

`min` takes one collection: use `Math.min(a, b)` to compare two numbers.

Objects and maps supply their values. An async iterable produces a promise. Use [minBy](minBy.md) to return the item with the lowest score.

**Related ESLint** · [`riocuru/prefer-min-max`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-min-max.md)
