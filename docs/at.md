# at

[API index](../API.md) · Strings and sequences · [Source](../lib/arrayMethods.js)

Select the item at a positive or negative index in place of `callProp("at", index)`. Works on arrays, strings, and TypedArrays.

```js
import { at, pipe, split } from "riocuru";

const arn = "arn:aws:s3:us-east-1:123456789012:my-bucket";
pipe(arn, split(":"), at(-2));
// → "123456789012"
```
