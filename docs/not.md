# not

[API index](../API.md) · [Compare](../API.md#compare) · [Source](../lib/not.js)

Invert a predicate in place of `x => !test(x)`. If the test returns a promise, negate its resolved result.

```js
import { get, isEmpty, not, pipe } from "riocuru";

const cart = { items: ["keyboard"] };
pipe(cart, get("items"), not(isEmpty));
// → true
```

**Related ESLint rules** · [`riocuru/no-inline-negation`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-inline-negation.md)
