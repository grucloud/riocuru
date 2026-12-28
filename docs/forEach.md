# forEach

[API index](../API.md) · Iterate · [Source](../lib/forEach.js)

Run a side effect for every item and keep the original collection. Replace `map(tap(effect))` when the callback’s output is unused. Pending effects finish before the next stage.

```js
import { forEach, pipe } from "riocuru";

const seen = [];
pipe(
  [2, 1],
  forEach((n) => seen.push(n))
);
// → [2, 1]
```

**Related ESLint rules** · [`riocuru/no-map-tap`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-map-tap.md)
