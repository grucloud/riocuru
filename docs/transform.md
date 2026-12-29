# transform

[API index](../API.md) · [Transform](../API.md#transform) · [Source](../lib/transform.js)

Send items through a composed reducer into a chosen destination. Replace intermediate arrays and a final conversion loop. The initial value determines the destination type. Use ordinary collection stages for simple array results.

```js
import { Transducer, compose, get, pipe, transform } from "riocuru";

const orders = [
  { paid: true, city: "Paris" },
  { paid: false, city: "Rome" },
  { paid: true, city: "Paris" },
];
const paidCities = compose(
  Transducer.filter(get("paid")),
  Transducer.map(get("city"))
);
pipe(orders, transform(paidCities, new Set()));
// → new Set(["Paris"])
```

**Related ESLint rules** · [`riocuru/no-transducer-pipe`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-transducer-pipe.md) · [`riocuru/no-simple-transform`](https://github.com/grucloud/eslint-plugin-riocuru/blob/main/skills/riocuru/references/no-simple-transform.md)
