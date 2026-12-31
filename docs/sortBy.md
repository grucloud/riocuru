# sortBy

[API index](../API.md) · Search and group · [Source](../lib/sortBy.js)

For a two-item comparator or the native default order, use [`sort`](sort.md).

Order records by a derived key without mutating the input or recomputing the key on every comparison. Ties keep input order. Nullish and `NaN` keys sort last.

```js
import { pipe, pluck, sortBy } from "riocuru";

const products = [
  { name: "Mouse", price: 25 },
  { name: "Cable", price: 8 },
];
pipe(products, sortBy("price"), pluck("name"));
// → ["Cable", "Mouse"]
```
