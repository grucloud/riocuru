import { asyncIterable } from "./asyncIterable.js";
import { iterable } from "./iterable.js";
import { next } from "./next.js";
import { pending } from "./pending.js";

function* rows(x) {
  if (x instanceof Map) yield* x;
  else if (iterable(x)) {
    let i = 0;
    for (const value of x) yield [x instanceof Set ? value : i++, value];
  } else yield* Object.entries(x);
}

// Resume iteration after a promise without recursing for synchronous items.
export function fold(x, start, step, stop) {
  if (asyncIterable(x))
    return (async () => {
      let acc = await start,
        i = 0;
      for await (const value of x) {
        acc = await step(acc, value, i++, x);
        if (stop(acc)) break;
      }
      return acc;
    })();
  const iterator = rows(x);
  function fail(error) {
    // Preserve the original exception even if the source throws on close.
    try {
      iterator.return();
    } catch {}
    throw error;
  }
  function resume(acc) {
    try {
      while (!stop(acc)) {
        const item = iterator.next();
        if (item.done) return acc;
        const [key, value] = item.value;
        acc = step(acc, value, key, x);
        if (pending(acc)) return Promise.resolve(acc).then(resume, fail);
      }
    } catch (error) {
      return fail(error);
    }
    iterator.return();
    return acc;
  }
  return next(start, resume);
}
