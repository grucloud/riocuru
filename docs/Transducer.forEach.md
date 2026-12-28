# Transducer.forEach

[API index](../API.md) · [Transform](../API.md#transform) · [Source](../lib/transducerForEach.js)

Run an effect inside a reduction while forwarding the original item. Replace a second traversal just for logging. Async effects finish before forwarding.

```js
import { Transducer, pipe, transform } from "riocuru";

const seen = [];
pipe(
  [2, 2],
  transform(
    Transducer.forEach((n) => seen.push(n)),
    new Set()
  )
);
seen;
// → [2, 2]
```

**Related ESLint rules** · [`riocuru/no-transducer-pipe`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-transducer-pipe.md)
