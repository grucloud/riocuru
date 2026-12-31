# drop

[API index](../API.md) · Strings and sequences · [Source](../lib/sequence.js)

Skip the first `count` elements of an array, string or typed array,
or lazily skip them when consuming a synchronous iterator.

```js
import { drop, lazy, pipe } from "riocuru";

drop(2)([1, 2, 3]); // [3]
pipe([1, 2, 3], lazy, drop(2), Array.from); // [3]
```

The count must be a non-negative safe integer. An iterator gives a single-use
iterator, which reads its source on demand. It is a [lazy](lazy.md) one only when the
source is: after an ordinary iterator, `map` and the other stages stay eager, and can be
asynchronous. A set, a map or an async iterable causes a TypeError. Use [lazyAsync](lazyAsync.md)
first to skip the items of an async iterable. See [take](take.md).
