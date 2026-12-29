# pipe

[API index](../API.md) · Compose and inspect · [Source](../lib/pipe.js)

Run steps from left to right in place of nested calls or a chain of `await` expressions. Pass a function first to build a reusable stage. Pass data first to run it immediately. Only the first stage receives all arguments.

```js
import { filter, get, pipe, pluck, reduce } from "riocuru";

const orders = [
  { paid: true, cents: 250 },
  { paid: false, cents: 100 },
  { paid: true, cents: 400 },
];
pipe(
  orders,
  filter(get("paid")),
  pluck("cents"),
  reduce((total, cents) => total + cents, 0)
);
// → 650
```

**Related ESLint rules** · [`riocuru/prefer-variadic-pipe`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-variadic-pipe.md) · [`riocuru/no-eager-function-pipe`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-eager-function-pipe.md) · [`riocuru/no-pipe-chain`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-pipe-chain.md)
