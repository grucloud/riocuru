# match

[API index](../API.md) · Strings and sequences · [Source](../lib/stringMethods.js)

Match an incoming string against a regular expression or string pattern in place of `callProp("match", pattern)`. Returns the match array or `null`.

```js
import { get, match, pipe } from "riocuru";

const tag = "v2.14.0";
pipe(tag, match(/v(\d+)\./), get(1));
// → "2"
```
