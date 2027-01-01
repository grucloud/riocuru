import { identity } from "./identity.js";
import { operator } from "./operator.js";
import { searchLast } from "./searchLast.js";

export const findLast = /* @__PURE__ */ operator((test) =>
  searchLast(test, identity, undefined)
);
