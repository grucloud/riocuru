# sumBy

[API index](../API.md) · Iterate · [Source](../lib/sumBy.js)

Add selected numeric values. This replaces `pipe(orders, pluck("cents"), sum)`.

```js
import { get, pipe, sumBy } from "riocuru";

const orders = [{ cents: 250 }, { cents: 175 }];
pipe(orders, sumBy(get("cents")));
// → 425
```

`sumBy(select)` starts at zero and adds each selected number without creating an intermediate array. The selector receives the value, key or index, and source. Return a number or a promise for one. A nonnumeric result raises a `TypeError`. Use `sumBy(get("price", 0))` to count missing or null prices as zero. Empty input gives `0`.

Async selectors run sequentially. For concurrent requests, keep `map.pool` followed by [sum](sum.md).

An empty synchronous input returns `0` immediately, even with an async callback. Use `await` when the input might be empty.

**Related ESLint rule** · [`riocuru/prefer-sum-by`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-sum-by.md)
