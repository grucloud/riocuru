# compose

[API index](../API.md) · Compose and inspect · [Source](../lib/compose.js)

Build a wrapper from the inside out. Replace `x => double(inc(x))` with `compose(double, inc)`. Pass only functions. When composing transducers the outer wrapper sees each item first.

```js
import { compose, pipe } from "riocuru";

const double = (n) => n * 2;
const inc = (n) => n + 1;

pipe(3, compose(double, inc));
// → 8
```

**Related ESLint rules** · [`riocuru/no-compose-data`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-compose-data.md) · [`riocuru/no-transducer-pipe`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-transducer-pipe.md)
