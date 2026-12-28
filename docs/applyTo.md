# applyTo

[API index](../API.md) · Construct data · [Source](../lib/applyTo.js)

Invoke a function arriving through a pipeline with a fixed argument. Replace `fn => fn(7)`. Calling `applyTo()` supplies `undefined` as the argument.

```js
import { applyTo, get, pipe } from "riocuru";

const actions = { double: (n) => n * 2 };

pipe(actions, get("double"), applyTo(7));
// → 14
```

**Related ESLint rules** · [`riocuru/prefer-apply-to`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-apply-to.md)
