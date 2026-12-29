# isEmpty

[API index](../API.md) · Inspect collections · [Source](../lib/isEmpty.js)

Test for no elements in place of comparing a count with zero. Null and undefined are empty. An object with a `length` field still has a key.

```js
import { get, isEmpty, pipe } from "riocuru";

const search = { results: [] };
pipe(search, get("results"), isEmpty);
// → true
```

**Related ESLint rules** · [`riocuru/prefer-is-empty`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-is-empty.md)
