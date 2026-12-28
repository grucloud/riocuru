# scan

[API index](../API.md) · Iterate · [Source](../lib/scan.js)

Keep each intermediate accumulator in place of maintaining a second array of running totals. An explicit seed starts the calculation and is omitted from the output.

```js
import { pipe, scan } from "riocuru";

const add = (total, n) => total + n;

pipe([2, 3, 4], scan(add, 0));
// → [2, 5, 9]
```

**Related ESLint rules** · [`riocuru/no-mutable-binding`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-mutable-binding.md)
