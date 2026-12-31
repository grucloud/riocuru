# first

[API index](../API.md) · Search and group · [Source](../lib/first.js)

Select the first item in place of `items[0]`. Empty or nullish input yields `undefined`.

For a synchronous iterator, `first` consumes one item and calls `return()` if
available. This closes a generator. Array iterators have no `return()`, so
you can continue reading from the second item.

For an async generator, or another async iterable such as a stream, `first` returns a
promise of the first item, and closes the source without reading the rest.

```js
import { first, pipe } from "riocuru";

const queue = ["order-42", "order-43"];
pipe(queue, first);
// → "order-42"
```

**Related ESLint rules** · [`riocuru/prefer-first-last`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-first-last.md)
