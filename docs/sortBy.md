# sortBy

[API index](../API.md) · Search and group · [Source](../lib/sortBy.js)

Order records by a derived key without mutating the input or recomputing the key on every comparison. Ties keep input order. Nullish and `NaN` keys sort last.

```js
import { pipe, sortBy } from "riocuru";

pipe([{ rank: 3 }, {}, { rank: 1 }], sortBy("rank"));
// → [{ rank: 1 }, { rank: 3 }, {}]
```
