# endsWith

[API index](../API.md) · Strings and sequences · [Source](../lib/stringMethods.js)

Test whether an incoming string ends with a suffix in place of `callProp("endsWith", suffix)`. Accepts an optional end position.

```js
import { endsWith, pipe } from "riocuru";

const filename = "index.test.js";
pipe(filename, endsWith(".test.js"));
// → true
```
