# isNil

[API index](../API.md) · Inspect collections · [Source](../lib/isNil.js)

Recognize a missing value, `null` or `undefined`, in place of `value == null`. Unlike `isEmpty`, it returns `false` for `""`, `[]` and `{}`, and unlike `not(Boolean)`, for `0` and `false`.

```js
import { get, isNil, pipe, when } from "riocuru";

const event = { summary: null };
pipe(event, get("summary"), when(isNil, "Untitled"));
// → "Untitled"
```

Use `not(isNil)` to check that a value is present:

```js
import { filter, isNil, not } from "riocuru";

filter(not(isNil))([0, null, "", undefined]);
// → [0, ""]
```
