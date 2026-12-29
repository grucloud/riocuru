# has

[API index](../API.md) · Inspect collections · [Source](../lib/has.js)

Check whether a key exists in place of testing its value for truthiness. It uses a collection’s `has` method or checks an object’s own property.

```js
import { has, pipe } from "riocuru";

const preferences = { notifications: false };
pipe(preferences, has("notifications"));
// → true
```
