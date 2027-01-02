# maxBy

[API index](../API.md) · Search and group · [Source](../lib/maxBy.js)

Select the record with the largest key in place of tracking a maximum and its record separately. The first maximum wins. Empty input yields `undefined`.

```js
import { maxBy, pipe } from "riocuru";

const files = [
  { name: "report.pdf", bytes: 8100 },
  { name: "notes.txt", bytes: 950 },
];
pipe(files, maxBy("bytes"));
// → { name: "report.pdf", bytes: 8100 }
```

Like [sortBy](sortBy.md), `maxBy` ranks `null`, `undefined` and `NaN` together after all other keys. If any keys are missing, the first record with a missing key wins.

An empty synchronous collection returns `undefined` immediately, even with an async callback. Use `await` to handle both synchronous and pending results.

**Related ESLint rules** · [`riocuru/no-mutable-binding`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-mutable-binding.md)
