# sort

[API index](../API.md) · Search and group · [Source](../lib/arrayMethods.js)

Use `sort()` or `sort(compare)` to order a copy of an array or typed array.
The input keeps its original order, so other stages can reuse it.

```js
import { pipe, sort } from "riocuru";

const cities = ["Paris", "Berlin", "Lisbon"];
pipe(cities, sort());
// → ["Berlin", "Lisbon", "Paris"]
```

Ordinary arrays use string order by default. For example, `10` comes before
`2`. Pass a synchronous comparator for numeric order.

```js
const prices = [10, 2, 5];
pipe(
  prices,
  sort((left, right) => left - right)
);
// → [2, 5, 10]
```

A negative result puts the left item first. A positive result puts the right
item first. Equal items keep their relative order. Use [`sortBy`](sortBy.md)
when you want to select a key once per item, including an asynchronous key.

The stage calls `items.toSorted(compare)`. The copy is shallow. Typed arrays use
numeric order by default. Unlike `callProp("sort", compare)` and
`items => items.sort(compare)`, this stage never sorts the input in place.
Keep the original method if other code depends on that mutation.

**Related ESLint rules** · [`riocuru/no-callprop-method`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-callprop-method.md) · [`riocuru/no-method-wrapper`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-method-wrapper.md)
