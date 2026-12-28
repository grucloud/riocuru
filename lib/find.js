import { identity } from "./identity.js";
import { operator } from "./operator.js";
import { search } from "./search.js";

export const find = /* @__PURE__ */ operator((test) => {
  const other = search(test, identity, undefined);
  return (xs) => (Array.isArray(xs) ? findArray(xs, test) : other(xs));
});

function findArray(xs, test) {
  for (let i = 0; i < xs.length; i++) {
    const value = xs[i];
    const yes = test(value, i, xs);
    if (typeof yes?.then === "function")
      return resumeFind(xs, test, i, value, yes);
    if (yes) return value;
  }
  return undefined;
}

// Return the value as tested, and await only the results that are promises.
async function resumeFind(xs, test, i, value, yes) {
  if (await yes) return value;
  while (++i < xs.length) {
    value = xs[i];
    const result = test(value, i, xs);
    if (typeof result?.then === "function" ? await result : result)
      return value;
  }
  return undefined;
}
