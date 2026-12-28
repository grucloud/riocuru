# tap.if

[API index](../API.md) · Compose and inspect · [Source](../lib/tapIf.js)

Run an effect only when a test passes. Replace a conditional log followed by an unconditional return. Both branches keep the input.

```js
import { pipe, tap } from "riocuru";

const inc = (n) => n + 1;
const positive = (n) => n > 0;

pipe(-2, tap.if(positive, console.log), inc);
// → -1
```

**Related ESLint rules** · [`riocuru/prefer-when-unless`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-when-unless.md) · [`riocuru/no-bare-console-stage`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-bare-console-stage.md)
