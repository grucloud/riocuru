import { operator } from "./operator.js";
import { search } from "./search.js";

export const some = /* @__PURE__ */ operator((fn) =>
  search(fn, () => true, false)
);
