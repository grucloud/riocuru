# replaceAll

[API index](../API.md) · Strings and sequences · [Source](../lib/stringMethods.js)

Replace every occurrence of a string or global regular expression in an incoming string in place of `callProp("replaceAll", pattern, replacement)`.

```js
import { pipe, replaceAll } from "riocuru";

const slug = "hello_world_test";
pipe(slug, replaceAll("_", "-"));
// → "hello-world-test"
```
