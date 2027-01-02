# mapKeys

[API index](../API.md) · Iterate · [Source](../lib/mapKeys.js)

Use `mapKeys(fn)` to rename keys while keeping their values. It replaces `map.entries(([key, value]) => [fn(key), value])`.

```js
import { mapKeys, pipe, toLowerCase } from "riocuru";

const headers = { "Content-Type": "application/json", "X-Request-ID": "abc" };
pipe(headers, mapKeys(toLowerCase));
// → { "content-type": "application/json", "x-request-id": "abc" }
```

The mapper receives the key, value, and original source. A plain object supplies its own enumerable string keys. A `Map` produces a new `Map` and preserves key types. Values keep their original references.

When multiple keys map to the same key, the last entry in input order wins, even if the mapper is asynchronous. Use [map.entries](map.entries.md) when values also need to change.

An empty synchronous input returns an empty object or map immediately, even with an async callback. Use `await` when the input might be empty.

**Related ESLint rule** · [`riocuru/prefer-keys-values`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-keys-values.md)
