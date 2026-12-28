# switchCase

[API index](../API.md) · Branch and recover · [Source](../lib/switchCase.js)

Replace an `if / else if / else` chain with ordered predicate and result pairs. The first match wins. End with a fallback. Function branches receive the original arguments.

```js
import { eq, pipe, switchCase } from "riocuru";

const positive = (n) => n > 0;

pipe(-4, switchCase(eq(0), "zero", positive, "credit", "debit"));
// → "debit"
```

**Related ESLint rules** · [`riocuru/no-switchcase-without-default`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-switchcase-without-default.md) · [`riocuru/no-switchcase-thunks`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-switchcase-thunks.md) · [`riocuru/prefer-constant-branch`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-constant-branch.md)
