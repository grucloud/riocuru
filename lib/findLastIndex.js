import { operator } from "./operator.js";
import { searchLast } from "./searchLast.js";

const indexOfMatch = (_, key) => key;

export const findLastIndex = /* @__PURE__ */ operator((test) =>
  searchLast(test, indexOfMatch, -1)
);
