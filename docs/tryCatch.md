# tryCatch

[API index](../API.md) · Branch and recover · [Source](../lib/tryCatch.js)

Handle synchronous throws and rejected promises with one recovery stage. Replace a surrounding `try / catch / finally` block. Recovery receives the error followed by the original arguments. The optional finalizer receives the original arguments on either path.

```js
import { pipe, tryCatch } from "riocuru";

const cachedSettings = "invalid JSON";
pipe(
  cachedSettings,
  tryCatch(JSON.parse, () => ({ theme: "light" }))
);
// → { theme: "light" }
```

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md) · [`riocuru/no-finally`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-finally.md)
