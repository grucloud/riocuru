import { operator } from "./operator.js";
import { search } from "./search.js";

const indexHit = (_, key) => key;

export const findIndex = /* @__PURE__ */ operator((test) => (xs) => {
  if (!Array.isArray(xs)) return search(test, indexHit, -1)(xs);
  for (let i = 0; i < xs.length; i++) {
    const yes = test(xs[i], i, xs);
    if (typeof yes?.then === "function") return resumeIndex(xs, test, i, yes);
    if (yes) return i;
  }
  return -1;
});

async function resumeIndex(xs, test, i, yes) {
  if (await yes) return i;
  while (++i < xs.length) if (await test(xs[i], i, xs)) return i;
  return -1;
}
