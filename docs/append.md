# append

[API index](../API.md) · Combine · [Source](../lib/append.js)

Attach a fixed suffix in place of a template wrapper or concatenation callback. For arrays, concatenate the supplied item or array without changing the input.

```js
import { append, pipe } from "riocuru";

const report = "sales-2026";
pipe(report, append(".csv"));
// → "sales-2026.csv"
```

**Related ESLint rules** · [`riocuru/no-template-prepend-append`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-template-prepend-append.md)
