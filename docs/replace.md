# replace

[API index](../API.md) · Strings and sequences · [Source](../lib/stringMethods.js)

Replace the first match (or all matches for a global regular expression) in an incoming string in place of `callProp("replace", pattern, replacement)`.

```js
import { pipe, replace } from "riocuru";

const path = "/api//v1///orders";
pipe(path, replace(/\/+/g, "/"));
// → "/api/v1/orders"
```
