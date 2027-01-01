# takeLast

[API index](../API.md) · Strings and sequences · [Source](../lib/takeLast.js)

Use `takeLast(count)` to keep up to the final `count` items in their original order. It replaces `slice(-count)` for positive counts and handles zero explicitly.

```js
import { pipe, takeLast } from "riocuru";

const events = ["queued", "building", "testing", "deployed"];
pipe(events, takeLast(2));
// → ["testing", "deployed"]
```

A count of zero returns an empty sequence. A count greater than the length keeps everything. The count must be a non-negative safe integer.

Arrays, strings and typed arrays retain their sequence type. String counts use UTF-16 code units. For the other end of the sequence, see [take](take.md). To remove a suffix, see [dropLast](dropLast.md).

**Related ESLint rule** · [`riocuru/no-method-wrapper`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-method-wrapper.md)
