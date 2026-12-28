# tap

[API index](../API.md) · Compose and inspect · [Source](../lib/tap.js)

Run an effect between two stages without losing the value. Replace a logging block that ends in `return input`. An async effect finishes before the next stage starts.

```js
import { pipe, tap } from "riocuru";

const double = (n) => n * 2;

pipe(3, tap(console.log), double);
// → 6
```

**Related ESLint rules** · [`riocuru/no-bare-console-stage`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-bare-console-stage.md)
