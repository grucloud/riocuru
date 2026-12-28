# all

[API index](../API.md) · Construct data · [Source](../lib/all.js)

Use `all` to derive several results from the same input. It replaces assembling a record by hand or calling `Promise.all` on a list of independent operations.

## Build an object from one input

Use `all` to select, rename and compute fields in one step. Each function receives the original input.

```js
import { all, get, pipe, size } from "riocuru";

const order = {
  id: 42,
  customer: { name: "Ana" },
  items: ["keyboard", "mouse"],
};

pipe(
  order,
  all({
    orderId: get("id"),
    customerName: get("customer.name"),
    itemCount: pipe(get("items"), size),
  })
);
// → { orderId: 42, customerName: "Ana", itemCount: 2 }
```

The keys passed to `all` define the output. Only `itemCount` needs a second step, so its pipeline reads `items` and passes that array to `size`. To keep the original fields as well, use [assign](assign.md).

## Summarize an array as an object

Each selector receives the full array. To apply one function to each item instead, use [map](map.md). The literal `"ms"` passes through unchanged. A synchronous shape returns its result immediately.

```js
import { all, first, last, pipe, size } from "riocuru";

pipe([12, 18, 15], all({ start: first, end: last, samples: size, unit: "ms" }));
// → { start: 12, end: 15, samples: 3, unit: "ms" }
```

## Turn a record into an array

Use an array shape when the next operation expects positional values. The order of the selectors sets the order of the results.

```js
import { all, get, pipe } from "riocuru";

pipe({ id: 3, name: "Ana" }, all([get("name"), get("id")]));
// → ["Ana", 3]
```

## Run independent operations concurrently

Both stages receive the same path. `all` starts the second stage without waiting for the first to finish and returns a promise for the completed object.

```js
import { readFile, stat } from "node:fs/promises";
import { all, get, pipe } from "riocuru";

const readText = (path) => readFile(path, "utf8");

await pipe(
  "package.json",
  all({
    version: pipe(readText, JSON.parse, get("version")),
    bytes: pipe(stat, get("size")),
  })
);
// Returns { version, bytes } for the local package.
```

A promise in the shape is awaited. To return a function as data, wrap it in a callback such as `all({ handler: () => readText })`. If an operation rejects, the result rejects and work already started can still finish. Use [all.series](all.series.md) when one operation must finish before the next starts.

## Collect results in a Set

A Set shape gives a Set of results, so repeated values collapse into one. A Map shape preserves the keys, as in the [Map example](all.series.md#keep-numeric-keys-in-a-map). Generators and async generators yield operations whose results are collected in an array.

```js
import { all, identity, pipe } from "riocuru";

const magnitudes = new Set([identity, Math.abs]);

pipe(5, all(magnitudes));
// → new Set([5])
```

**Related ESLint rules** · [`riocuru/prefer-all`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-all.md) · [`riocuru/prefer-all-arguments`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/prefer-all-arguments.md)
