# matchAll

[API index](../API.md) · Strings and sequences · [Source](../lib/stringMethods.js)

List every match of a pattern in a string, each with its groups and its index. It returns an array, `[]` without a match, in place of `callProp("matchAll", pattern)` followed by `Array.from`.

```js
import { map, matchAll, pipe } from "riocuru";

const route = "/stays/{stayId}/guests/{guestId}";
pipe(
  route,
  matchAll(/\{(\w+)\}/g),
  map(([, name]) => name)
);
// → ["stayId", "guestId"]
```

A regular expression needs the `g` flag: without it, `matchAll` throws a `TypeError`, like the native method.

The native method returns an iterator, which finds one match at a time. Keep `callProp("matchAll", pattern)` before `reduce` or `lazy` for a large text, so that all its matches are not held in memory.

**Related ESLint rules** · [`riocuru/no-callprop-method`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-callprop-method.md)
