# find

[API index](../API.md) · Search and group · [Source](../lib/find.js)

Return the first matching item in place of `filter(test)[0]`. Stop searching at the first match and return `undefined` if none matches.

```js
import { eq, find, get, pipe } from "riocuru";

const orders = [
  { id: 41, paid: true },
  { id: 42, paid: false },
];
pipe(orders, find(eq(get("id"), 42)));
// → { id: 42, paid: false }
```

**Related ESLint rules** · [`riocuru/prefer-find`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-find.md)
