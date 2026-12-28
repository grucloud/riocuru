# not

[API index](../API.md) · [Compare](../API.md#compare) · [Source](../lib/not.js)

Invert a predicate in place of `x => !test(x)`. If the test returns a promise, negate its resolved result.

```js
import { isEmpty, not, pipe } from "riocuru";

pipe([1], not(isEmpty));
// → true
```

**Related ESLint rules** · [`riocuru/no-inline-negation`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-inline-negation.md)
