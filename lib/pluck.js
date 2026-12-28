import { get } from "./get.js";
import { map } from "./map.js";

export const pluck = (path) => map(get(path));
