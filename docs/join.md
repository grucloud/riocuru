# join

[API index](../API.md) · Strings and sequences · [Source](../lib/arrayMethods.js)

Concatenate array items into a string in place of `callProp("join", separator)`. Defaults to `","` when called without a separator.

```js
import { join, pipe } from "riocuru";

const segments = ["api", "v1", "orders"];
pipe(segments, join("/"));
// → "api/v1/orders"
```
