# slice

[API index](../API.md) · Strings and sequences · [Source](../lib/arrayMethods.js)

Extract a shallow portion of an array, string, or TypedArray in place of `callProp("slice", start, end)` without mutating the input.

```js
import { pipe, slice } from "riocuru";

const items = ["a", "b", "c", "d"];
pipe(items, slice(1, -1));
// → ["b", "c"]
```
