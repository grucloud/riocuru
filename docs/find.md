# find

[API index](../API.md) · Search and group · [Source](../lib/find.js)

Return the first matching item in place of `filter(test)[0]`. Stop searching at the first match and return `undefined` if none matches.

```js
import { find, pipe } from "riocuru";

const positive = (n) => n > 0;

pipe([-2, 4, 7], find(positive));
// → 4
```

**Related ESLint rules** · [`riocuru/prefer-find`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-find.md)
