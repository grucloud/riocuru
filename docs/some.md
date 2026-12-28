# some

[API index](../API.md) · Search and group · [Source](../lib/some.js)

Ask whether at least one item matches. Replace `findIndex(test) !== -1` when the position is irrelevant. Stop at the first match.

```js
import { pipe, some } from "riocuru";

const positive = (n) => n > 0;

pipe([-2, 0, 1], some(positive));
// → true
```

**Related ESLint rules** · [`riocuru/prefer-find-index`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-find-index.md)
