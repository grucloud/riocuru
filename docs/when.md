# when

[API index](../API.md) · Branch and recover · [Source](../lib/when.js)

Transform only matching inputs. Replace `x => positive(x) ? double(x) : x`. The other branch passes the value through unchanged.

```js
import { pipe, when } from "riocuru";

const double = (n) => n * 2;
const positive = (n) => n > 0;

pipe(3, when(positive, double));
// → 6
```

**Related ESLint rules** · [`riocuru/prefer-when-unless`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-when-unless.md)
