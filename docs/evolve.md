# evolve

[API index](../API.md) · Read and update · [Source](../lib/evolve.js)

Update several fields, each from its own current value. Replace `assign({ name: pipe(get("name"), trim) })`, which names each field twice. The other fields are kept, and the input is not changed.

```js
import { evolve, pipe, trim } from "riocuru";

const product = { name: " Tea ", price: 5, tag: "drink" };
pipe(product, evolve({ name: trim, price: (price) => price * 2 }));
// → { name: "Tea", price: 10, tag: "drink" }
```

Each function receives only the value of its field. Use [assign](assign.md) to add a field or to read other fields, and [set](set.md) to update a nested path.

## Missing fields

A field missing from the input is skipped: its function is not called and the field is not added. A field present with the value `undefined` or `null` is passed to its function. When the input has none of the fields, or is `null`, it is returned as it is.

```js
pipe({ price: 5 }, evolve({ name: trim, price: (price) => price * 2 }));
// → { price: 10 }
```

## Asynchronous functions

When a function returns a promise, the result is a promise of the whole object. The functions run in parallel.

```js
await pipe({ id: 1, tag: "x" }, evolve({ id: async (id) => id + 1 }));
// → { id: 2, tag: "x" }
```

## Nested fields

Every rule is a function: anything else throws a `TypeError` when `evolve` is called. For a nested object, use another `evolve` as the function.

```js
pipe(
  { user: { name: " Ada ", age: 36 } },
  evolve({ user: evolve({ name: trim }) })
);
// → { user: { name: "Ada", age: 36 } }
```
