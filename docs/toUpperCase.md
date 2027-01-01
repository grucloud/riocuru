# toUpperCase

[API index](../API.md) · Strings and sequences · [Source](../lib/stringMethods.js)

Convert an incoming string to uppercase in place of `callProp("toUpperCase")`. Pass directly as a stage without calling it.

```js
import { pipe, toUpperCase } from "riocuru";

const method = "post";
pipe(method, toUpperCase);
// → "POST"
```
