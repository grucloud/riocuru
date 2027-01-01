# split

[API index](../API.md) · Strings and sequences · [Source](../lib/stringMethods.js)

Split an incoming string by a separator or regular expression in place of `callProp("split", separator)`. Accepts an optional limit.

```js
import { pipe, split } from "riocuru";

const csv = "us-east-1,eu-west-1,ap-south-1";
pipe(csv, split(","));
// → ["us-east-1", "eu-west-1", "ap-south-1"]
```
