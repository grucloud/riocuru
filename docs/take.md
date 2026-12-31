# take

[API index](../API.md) · Strings and sequences · [Source](../lib/sequence.js)

Return at most the first `count` elements of an array, string or typed array,
or lazily yield them from a synchronous iterator.

```js
import { take, lazy, pipe } from "riocuru";

take(2)([1, 2, 3]); // [1, 2]
pipe([1, 2, 3], lazy, take(2), Array.from); // [1, 2]
```

The count must be a non-negative safe integer. An iterator gives a single-use
iterator, which reads its source on demand. It is a [lazy](lazy.md) one only when the
source is: after an ordinary iterator, `map` and the other stages stay eager, and can be
asynchronous. A set, a map or an async iterable causes a TypeError. Use [lazyAsync](lazyAsync.md)
first to take the items of an async iterable. See [drop](drop.md).
