# all.series

[API index](../API.md) · Construct data · [Source](../lib/allSeries.js)

Use `all.series` to run several operations on the same input, one at a time, and collect their results. It replaces a sequence of separate awaits followed by assembling an object or array.

## Run operations in order and name their results

Save an order before sending its confirmation. These stand-ins return the order ID and the recipient so you can run the example locally.

```js
import { all, pipe } from "riocuru";

const order = { id: 42, email: "ana@example.com" };

const saveOrder = async (order) => order.id;
const sendConfirmation = async (order) => order.email;

await pipe(
  order,
  all.series({
    savedId: saveOrder,
    sentTo: sendConfirmation,
  })
);
// → { savedId: 42, sentTo: "ana@example.com" }
```

`all.series` waits for `saveOrder` to finish before calling `sendConfirmation`. If saving fails, it skips the confirmation. Both functions receive `order`. Use [pipe](pipe.md) if the second function needs the first function’s result instead.

Object fields run in `Object.keys` order. Pass functions to control when work starts. A promise created in advance may already be running. For independent operations that can overlap, use [all](all.md).

## Collect results in an array

An array shape collects results by position. Each operation receives the same input, even after an earlier operation changes the state it reads.

```js
import { all, pipe } from "riocuru";

const queue = ["order-42", "order-43"];
const takeNext = async (orders) => orders.shift();

await pipe(queue, all.series([takeNext, takeNext]));
// → ["order-42", "order-43"]
```

## Keep numeric keys in a Map

Use a Map shape when converting its keys to object property names would lose information. Map entries run in insertion order.

```js
import { all, pipe } from "riocuru";

const prices = new Map([
  [1, (price) => price],
  [2, (price) => price * 2],
]);

pipe(15, all.series(prices));
// → new Map([[1, 15], [2, 30]])
```

Like `all`, this also accepts sets and iterables. A synchronous shape returns directly. A pending result makes the stage asynchronous. Use [map.series](map.series.md) for one operation applied sequentially to many inputs.

**Related ESLint rules** · [`riocuru/no-imperative-control-flow`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-imperative-control-flow.md)
