# trim

[API index](../API.md) · Strings and sequences · [Source](../lib/stringMethods.js)

Remove leading and trailing whitespace from an incoming string in place of `callProp("trim")`. Pass directly as a stage without calling it.

```js
import { pipe, trim } from "riocuru";

const line = "  hello world \n";
pipe(line, trim);
// → "hello world"
```
