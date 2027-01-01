# toLowerCase

[API index](../API.md) · Strings and sequences · [Source](../lib/stringMethods.js)

Convert an incoming string to lowercase in place of `callProp("toLowerCase")`. Pass directly as a stage without calling it.

```js
import { pipe, toLowerCase } from "riocuru";

const header = "Content-Type";
pipe(header, toLowerCase);
// → "content-type"
```
