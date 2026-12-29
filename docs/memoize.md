# memoize

[API index](../API.md) · Compose and inspect · [Source](../lib/memoize.js)

Reuse an expensive result in place of a hand-written cache check. The first argument is the default key. A synchronous `resolver` can select another key. Concurrent calls share pending work and a rejection removes its cache entry.

```js
import { eq, first, get, last, map, memoize, pipe } from "riocuru";

const parse = pipe(JSON, get("parse"), memoize());
const settings = '{"theme":"dark"}';
pipe([settings, settings], map(parse), eq(first, last));
// → true
```
