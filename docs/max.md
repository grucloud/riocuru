# max

[API index](../API.md) · Iterate · [Source](../lib/max.js)

Find the largest numeric value. Use it in place of `Math.max(...widths)`.

```js
import { max, pipe } from "riocuru";

const widths = [14, 28, 9];
pipe(widths, max);
// → 28
```

Pass `max` directly as a stage. It reads numbers in one pass without spreading them into a function call. Empty input returns `-Infinity`, and so does `null` or `undefined`, where `Math.max(...null)` throws. Check first when the collection can be missing. A `NaN` value makes the result `NaN`.

`max` takes one collection: use `Math.max(a, b)` to compare two numbers.

Objects and maps supply their values. An async iterable produces a promise. Use [maxBy](maxBy.md) to return the item with the highest score.

**Related ESLint** · [`riocuru/prefer-min-max`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-min-max.md)
