# some

[API index](../API.md) · Search and group · [Source](../lib/some.js)

Ask whether at least one item matches. Replace `findIndex(test) !== -1` when the position is irrelevant. Stop at the first match.

```js
import { eq, get, pipe, some } from "riocuru";

const cart = [{ stock: 4 }, { stock: 0 }];
pipe(cart, some(eq(get("stock"), 0)));
// → true
```

**Related ESLint rules** · [`riocuru/prefer-find-index`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-find-index.md)
