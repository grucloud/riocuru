# excludes

[API index](../API.md) · Inspect collections · [Source](../lib/excludes.js)

Test whether a value is absent. This replaces `pipe(path, not(includes("..")))`.

```js
import { excludes, pipe } from "riocuru";

const path = "assets/logo.svg";
pipe(path, excludes(".."));
// → true
```

`excludes(item)` returns the opposite of [includes](includes.md). It checks a substring in text and a value in an array, object, map or set. For example, `pipe([200, 204], excludes(404))` returns `true`.

Use [none](none.md) for a predicate or an iterator.

**Related ESLint rule** · [`riocuru/prefer-excludes`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-excludes.md)
