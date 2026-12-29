import { pluckDeep } from "./pluckDeep.js";
import { get } from "./get.js";
import { map } from "./map.js";

const pluckEach = (path) => map(get(path));

export const pluck = /* @__PURE__ */ Object.assign(pluckEach, {
  deep: pluckDeep,
});
