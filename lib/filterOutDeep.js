import { filterDeep } from "./filterDeep.js";
import { not } from "./not.js";
import { operator } from "./operator.js";

export const filterOutDeep = /* @__PURE__ */ operator((test) =>
  filterDeep(not(test))
);
