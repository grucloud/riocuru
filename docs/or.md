# or

[API index](../API.md) · [Compare](../API.md#compare) · [Source](../lib/or.js)

Accept any matching test in place of chaining calls with logical OR. Stop at the first truthy result and return a boolean. Use `switchCase` to select a value.

```js
import { eq, or, pipe } from "riocuru";

pipe("open", or(eq("new"), eq("open")));
// → true
```

**Related ESLint rules** · [`riocuru/no-logical-operators`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-logical-operators.md) · [`riocuru/prefer-variadic-pipe`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-variadic-pipe.md)
