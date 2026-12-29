# tap

[API index](../API.md) · Compose and inspect · [Source](../lib/tap.js)

Run an effect between two stages without losing the value. Replace a logging block that ends in `return input`. An async effect finishes before the next stage starts.

```js
import { get, pipe, tap } from "riocuru";

const order = { id: 42, total: 80 };
pipe(order, tap(console.log), get("total"));
// → 80
```

**Related ESLint rules** · [`riocuru/no-bare-console-stage`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-bare-console-stage.md)
