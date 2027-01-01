# isNotEmpty

[API index](../API.md) · Inspect collections · [Source](../lib/isNotEmpty.js)

Check for a nonempty collection. This replaces `pipe(cart, not(isEmpty))`.

```js
import { isNotEmpty, pipe } from "riocuru";

const cart = [{ id: 12 }];
pipe(cart, isNotEmpty);
// → true
```

Use `pipe(groups, filter(isNotEmpty))` to keep populated groups. [isEmpty](isEmpty.md) returns the opposite result.

## Input and results

| Input | `isEmpty` | `isNotEmpty` |
| --- | --- | --- |
| `null` | `true` | `false` |
| `undefined` | `true` | `false` |
| `{}` | `true` | `false` |
| `{ name: "Ada" }` | `false` | `true` |
| `{ value: undefined }` | `false` | `true` |
| `{ length: 0 }` | `false` | `true` |
| `{ size: 0 }` | `false` | `true` |
| `[]` | `true` | `false` |
| `[null]` | `false` | `true` |
| `[0]` | `false` | `true` |
| `""` | `true` | `false` |
| `" "` | `false` | `true` |
| `"hello"` | `false` | `true` |
| `0` | `false` | `true` |
| `42` | `false` | `true` |
| `NaN` | `false` | `true` |
| `false` | `false` | `true` |
| `true` | `false` | `true` |
| `new Set()` | `true` | `false` |
| `new Set([0])` | `false` | `true` |
| `new Map()` | `true` | `false` |
| `new Map([["key", null]])` | `false` | `true` |
| `new Uint8Array(0)` | `true` | `false` |
| `new Uint8Array(2)` | `false` | `true` |
| `new Date(0)` | `false` | `true` |
| `[][Symbol.iterator]()` | throws `TypeError` | throws `TypeError` |

A single entry makes a collection nonempty, even when its value is `null` or `undefined`. For plain objects, both helpers count own enumerable string keys. Fields named `length` or `size` count like any other key.

Both helpers reject iterators. Use `pipe(iterator, some(() => true))` to check for an item if consuming it is acceptable.

**Related ESLint rule** · [`riocuru/prefer-is-not-empty`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-is-not-empty.md)
