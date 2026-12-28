# transform

[API index](../API.md) · [Transform](../API.md#transform) · [Source](../lib/transform.js)

Send items through a composed reducer into a chosen destination. Replace intermediate arrays and a final conversion loop. The initial value determines the destination type. Use ordinary collection stages for simple array results.

```js
import { Transducer, compose, pipe, transform } from "riocuru";

const double = (n) => n * 2;
const positive = (n) => n > 0;

pipe(
  [-1, 2, 2],
  transform(
    compose(Transducer.filter(positive), Transducer.map(double)),
    new Set()
  )
);
// → new Set([4])
```

**Related ESLint rules** · [`riocuru/no-transducer-pipe`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-transducer-pipe.md) · [`riocuru/no-simple-transform`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-simple-transform.md)
