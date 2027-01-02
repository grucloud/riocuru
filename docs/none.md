# none

[API index](../API.md) · Search and group · [Source](../lib/none.js)

Check that no item matches. This replaces `pipe(jobs, not(some(get("failed"))))`.

```js
import { get, none, pipe } from "riocuru";

const jobs = [{ failed: false }, { failed: false }];
pipe(jobs, none(get("failed")));
// → true
```

`none(test)` returns `false` at the first truthy result. An empty collection returns `true`. The predicate receives the value, key or index, and source.

It accepts lazy sources and waits for each async predicate before checking the next item. A pending result or async iterable makes the answer a promise. See [some](some.md) for the opposite test.

An empty synchronous input returns `true` immediately, even with an async callback. Use `await` when the input might be empty.

**Related ESLint rule** · [`riocuru/prefer-none`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-none.md)
