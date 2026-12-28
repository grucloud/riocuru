# noop

[API index](../API.md) · Compose and inspect · [Source](../lib/noop.js)

Supply an intentionally empty callback in place of repeated `() => {}` placeholders. It returns `undefined`. Choose `identity` if the caller needs its input back.

```js
import { noop, pipe } from "riocuru";

pipe(42, noop);
// → undefined
```
