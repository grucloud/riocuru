# reduce

[API index](../API.md) · Iterate · [Source](../lib/reduce.js)

Compute a single result by passing an accumulator from item to item. Replace a mutable total and loop. An explicit initial value also defines the result for empty input.

```js
import { pipe, reduce } from "riocuru";

const cart = [{ price: 12 }, { price: 8 }];
pipe(
  cart,
  reduce((total, item) => total + item.price, 0)
);
// → 20
```

**Related ESLint rules** · [`riocuru/no-mutable-binding`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-mutable-binding.md) · [`riocuru/no-spread-accumulator`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-spread-accumulator.md)
