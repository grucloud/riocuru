# unless

[API index](../API.md) · Branch and recover · [Source](../lib/unless.js)

Transform only when a test fails. Replace `x => positive(x) ? x : 0` without writing a second predicate.

```js
import { pipe, unless } from "riocuru";

const positive = (n) => n > 0;

pipe(-3, unless(positive, 0));
// → 0
```

**Related ESLint rules** · [`riocuru/prefer-when-unless`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-when-unless.md)
