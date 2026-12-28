# Transducer.flatMap

[API index](../API.md) · [Transform](../API.md#transform) · [Source](../lib/transducerFlatMap.js)

Send each element of a returned array individually to the next reducer. Replace building and flattening intermediate arrays. A scalar result contributes one item.

```js
import { Transducer, pipe, transform } from "riocuru";

const double = (n) => n * 2;

pipe(
  [1, 2],
  transform(
    Transducer.flatMap((n) => [n, double(n)]),
    new Set()
  )
);
// → new Set([1, 2, 4])
```

**Related ESLint rules** · [`riocuru/no-simple-transform`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-simple-transform.md) · [`riocuru/no-transducer-pipe`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-transducer-pipe.md)
