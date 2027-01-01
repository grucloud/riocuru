# startsWith

[API index](../API.md) · Strings and sequences · [Source](../lib/stringMethods.js)

Test whether an incoming string starts with a prefix in place of `callProp("startsWith", prefix)`. Accepts an optional start position.

```js
import { pipe, startsWith } from "riocuru";

const arn = "arn:aws:s3:::my-bucket";
pipe(arn, startsWith("arn:aws:"));
// → true
```
