# noop

[API index](../API.md) · Compose and inspect · [Source](../lib/noop.js)

Supply an intentionally empty callback in place of repeated `() => {}` placeholders. It returns `undefined`. Choose `identity` if the caller needs its input back.

```js
import { get, noop, pipe, tap } from "riocuru";

const settings = { theme: "dark" };
const onSave = pipe(
  settings,
  get("onSave", () => noop)
);
pipe(settings, tap(onSave), get("theme"));
// → "dark"
```
