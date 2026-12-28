# Transducer.filter

[API index](../API.md) · [Transform](../API.md#transform) · [Source](../lib/transducerFilter.js)

Skip nonmatching items before they reach the reducer. Replace a separate filtered array when writing directly into another destination.

```js
import { Transducer, pipe, transform } from "riocuru";

const positive = (n) => n > 0;

pipe([-1, 2], transform(Transducer.filter(positive), new Set()));
// → new Set([2])
```

**Related ESLint rules** · [`riocuru/no-simple-transform`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-simple-transform.md) · [`riocuru/no-transducer-pipe`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-transducer-pipe.md)
